import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
import { Browser, sleep } from "./lib/cdp.mjs";

const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/";
const output = ".taste-skill/qa/contact";
mkdirSync(output, { recursive: true });
const checks = [];
function check(condition, label) { assert.ok(condition, label); checks.push(label); }
async function waitFor(page, fn) {
  for (let i = 0; i < 80; i++) { if (await page.eval(fn)) return; await sleep(50); }
  throw new Error(`Timed out: ${fn}`);
}
async function tab(page) {
  await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
}
async function fill(page, values) {
  await page.eval(values => {
    for (const [name, value] of Object.entries(values)) {
      const e = document.querySelector(`#contact-${name}`);
      const prototype = e.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(prototype, "value").set.call(e, value);
      e.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, values);
}
const formspreeEndpoint = "https://formspree.io/f/xpppakld";
const fixture = { mode: "accepted", requests: [], held: [] };
const server = await createServer({
  logLevel: "error",
  define: { "import.meta.env.VITE_CONTACT_ENDPOINT": JSON.stringify(formspreeEndpoint) },
  server: { host: "127.0.0.1", port: 0 },
});
async function interceptFormspree(page) {
  await page.send("Fetch.enable", { patterns: [{ urlPattern: "https://formspree.io/f/*", requestStage: "Request" }] });
  const corsHeaders = [
    { name: "Access-Control-Allow-Origin", value: "*" },
    { name: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
    { name: "Access-Control-Allow-Headers", value: "Content-Type" },
  ];
  browser.on(page.sessionId, "Fetch.requestPaused", event => {
    if (event.request.method === "OPTIONS") {
      page.send("Fetch.fulfillRequest", {
        requestId: event.requestId, responseCode: 204, responseHeaders: corsHeaders,
      }).catch(error => { throw error; });
      return;
    }
    fixture.requests.push({ ...JSON.parse(event.request.postData), url: event.request.url, method: event.request.method, headers: event.request.headers });
    const reply = async () => {
      if (fixture.mode === "network") return page.send("Fetch.failRequest", { requestId: event.requestId, errorReason: "Failed" });
      const receipt = fixture.mode === "accepted" ? { ok: true, next: "/thanks" }
        : fixture.mode === "accepted-without-marker" ? {}
        : { ok: false, errors: [{ message: "Please try again." }] };
      await page.send("Fetch.fulfillRequest", {
        requestId: event.requestId,
        responseCode: fixture.mode === "rejected" ? 422 : fixture.mode === "limited" ? 429 : 200,
        responseHeaders: [...corsHeaders, { name: "Content-Type", value: fixture.mode === "malformed" ? "text/html" : "application/json" }],
        body: Buffer.from(fixture.mode === "malformed" ? "<html>Not an acceptance receipt</html>" : JSON.stringify(receipt)).toString("base64"),
      });
    };
    if (fixture.mode === "hold") fixture.held.push(reply); else reply().catch(error => { throw error; });
  });
}
await server.listen();
const fixtureUrl = server.resolvedUrls.local[0];
const browser = await Browser.launch();
try {
  for (const [width, height] of [[1586, 992], [1440, 1000], [1024, 900], [768, 1024], [390, 844], [320, 740]]) {
    const page = await browser.newPage({ width, height, mobile: width < 600 });
    await page.goto(url, { settleMs: 400 });
    await page.eval(() => document.fonts.ready);
    await page.eval(() => document.querySelector("#contact").scrollIntoView({ behavior: "instant" }));
    await page.screenshot(); await sleep(650);
    const state = await page.eval(() => {
      const rect = s => document.querySelector(s).getBoundingClientRect();
      const copy = rect(".contact-copy"), panel = rect(".contact-panel");
      const name = rect("#contact-name"), email = rect("#contact-email");
      const footer = rect(".contact-footer"), motif = rect(".contact-motif");
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        desktop: panel.left > copy.left && panel.top < copy.bottom,
        stacked: panel.top > copy.bottom,
        fieldsSideBySide: Math.abs(name.top - email.top) < 1,
        fieldsStacked: email.top > name.bottom,
        footerFits: footer.left >= 0 && footer.right <= innerWidth,
        disabled: document.querySelector(".contact-submit").disabled,
        email: document.querySelector(".email-action").getAttribute("href"),
        socials: [...document.querySelectorAll(".contact-socials a")].map(a => a.href),
        // Phones: at most 160px tall, in its own space above the footer text. Wider: bleeds off the left edge.
        motif: (innerWidth < 768 ? motif.height <= 161 && motif.bottom <= footer.top : motif.left <= 0 && motif.right < innerWidth)
          && getComputedStyle(document.querySelector(".contact-motif")).pointerEvents === "none",
        paths: [...document.querySelectorAll(".contact-motif path")].map(p => ({ d:p.getAttribute("d"), fill:p.getAttribute("fill") })),
        labels: [...document.querySelectorAll("#contact input, #contact textarea")].every(e => !!e.labels.length && parseFloat(getComputedStyle(e).fontSize) >= 16 && e.getBoundingClientRect().height >= 44),
        required: !document.querySelector("#contact-name").required && document.querySelector("#contact-email").required && document.querySelector("#contact-message").required,
        headings: [...document.querySelectorAll("#contact h2, #contact h3")].every(e => e.getBoundingClientRect().height <= parseFloat(getComputedStyle(e).lineHeight) * 2.1),
      };
    });
    check(!state.overflow && state.footerFits && state.headings, `No overflow, clipped footer, or excess heading lines at ${width}px`);
    check(width > 1000 ? state.desktop : state.stacked, `Responsive Contact columns at ${width}px`);
    check(width > 600 ? state.fieldsSideBySide : state.fieldsStacked, `Responsive field layout at ${width}px`);
    check(!state.disabled, `Configured Formspree form enables Send at ${width}px`);
    check(state.email === "mailto:idmossab@gmail.com", `Working mailto retained at ${width}px`);
    check(JSON.stringify(state.socials) === JSON.stringify(["https://www.linkedin.com/in/mossab-idbenkellal/", "https://github.com/idmossab"]), `Verified social links at ${width}px`);
    check(state.motif && state.paths.length === 3 && state.paths[0].fill === "currentColor" && state.paths[1].fill === "currentColor" && state.paths[2].fill === "var(--accent)" && state.paths[2].d === "M108 0h24v24L108 0Z", `Original MI geometry and integrated cap at ${width}px`);
    check(state.labels && state.required, `Readable labelled fields and correct required semantics at ${width}px`);
    await page.screenshot({ path: `${output}/${width}-contact.jpg` });
    await page.eval(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await page.screenshot({ path: `${output}/${width}-footer.jpg` });
    check(page.consoleErrors.length === 0, `No runtime errors at ${width}px`);
    await page.send("Target.closeTarget", { targetId: page.targetId });
  }

  const page = await browser.newPage({ width: 1440, height: 1000 });
  await interceptFormspree(page);
  await page.goto(fixtureUrl, { settleMs: 500 });
  await page.eval(() => document.querySelector("#contact").scrollIntoView({ behavior: "instant" }));
  check(await page.eval(() => !document.querySelector(".contact-submit").disabled), "Configured endpoint enables Send");
  await page.eval(() => document.querySelector("#contact form").requestSubmit());
  await waitFor(page, () => document.querySelectorAll(".contact-field-error").length === 2);
  check(await page.eval(() => document.activeElement.id === "contact-email" && document.querySelector("#contact-email").getAttribute("aria-describedby") === "contact-email-error"), "Empty required fields show associated inline errors and focus Email");
  check(fixture.requests.length === 0, "Invalid input never reaches delivery");
  await fill(page, { name: "Retained draft", email: "invalid", message: "   " });
  await page.eval(() => document.querySelector("#contact form").requestSubmit());
  await waitFor(page, () => document.querySelector("#contact-email-error")?.textContent.includes("valid email"));
  check(await page.eval(() => document.querySelector("#contact-name").value === "Retained draft" && Boolean(document.querySelector("#contact-message-error"))), "Invalid email and whitespace message retain text");

  await fill(page, { name: "", email: "sender@example.com", message: "A useful idea" });
  await page.eval(() => document.querySelector("#contact-name").focus());
  for (const id of ["contact-email", "contact-message"]) {
    await tab(page);
    check(await page.eval(id => document.activeElement.id === id, id), `Keyboard naturally reaches ${id}`);
  }
  await tab(page);
  check(await page.eval(() => document.activeElement.classList.contains("contact-submit") && getComputedStyle(document.activeElement).outlineStyle !== "none"), "Keyboard reaches Send with visible focus");

  fixture.mode = "hold";
  await page.eval(() => { const form = document.querySelector("#contact form"); form.requestSubmit(); form.requestSubmit(); });
  await waitFor(page, () => document.querySelector(".contact-submit").textContent.includes("Sending"));
  for (let i = 0; i < 40 && !fixture.held.length; i++) await sleep(50);
  check(fixture.requests.length === 1 && fixture.held.length === 1, "Pending request prevents duplicate submission");
  check(await page.eval(() => document.querySelector("#contact form").getAttribute("aria-busy") === "true" && document.querySelector("#contact-message").readOnly && document.querySelector(".contact-submit").ariaDisabled === "true" && !document.querySelector(".contact-form-status").textContent.includes("Thanks")), "Sending is accessible and never claims early success");
  check(fixture.requests[0].name === "" && fixture.requests[0].email === "sender@example.com", "Name is optional in the actual request payload");
  fixture.mode = "accepted"; await fixture.held.shift()();
  await waitFor(page, () => document.querySelector(".contact-form-status").textContent.includes("Thanks"));
  check(await page.eval(() => document.querySelector(".contact-submit").ariaDisabled === "true" && document.querySelector("#contact-message").value === "A useful idea"), "Only confirmed acceptance shows success, retains draft, and blocks repeated Send");

  const acceptedCount = fixture.requests.length;
  await page.eval(() => document.querySelector("#contact form").requestSubmit());
  await sleep(100);
  check(fixture.requests.length === acceptedCount, "Confirmed draft cannot be resubmitted until edited");

  check(fixture.requests[0].url === formspreeEndpoint && fixture.requests[0].method === "POST" && fixture.requests[0].headers.Accept === "application/json" && fixture.requests[0].message === "A useful idea", "POST sends all three fields to the exact Formspree endpoint with JSON acceptance requested");
  check(await page.eval(() => location.pathname === "/" && !location.hash), "Accepted Formspree submission stays on the page");

  for (const mode of ["rejected", "limited", "unconfirmed", "malformed", "network"]) {
    fixture.mode = mode;
    await fill(page, { name: "Retained draft", message: `Preserve after ${mode}` });
    await page.eval(() => { document.querySelector(".contact-submit").focus(); document.querySelector("#contact form").requestSubmit(); });
    await waitFor(page, () => document.querySelector(".contact-form-status").textContent.includes("couldn’t"));
    check(await page.eval(() => document.activeElement.classList.contains("contact-submit")), `Keyboard focus stays on Send after a ${mode} error`);
    check(await page.eval(mode => document.querySelector("#contact-name").value === "Retained draft" && document.querySelector("#contact-email").value === "sender@example.com" && document.querySelector("#contact-message").value === `Preserve after ${mode}` && document.querySelector(".contact-submit").ariaDisabled !== "true" && !document.querySelector("#contact-message").readOnly, mode), `Recoverable ${mode} error preserves every field and allows retry`);
  }
  fixture.mode = "accepted";
  await page.eval(() => document.querySelector("#contact form").requestSubmit());
  await waitFor(page, () => document.querySelector(".contact-form-status").textContent.includes("Thanks"));
  check(true, "Retry succeeds after network error");

  fixture.mode = "accepted-without-marker";
  await fill(page, { message: "HTTP acceptance without a custom receipt field" });
  await page.eval(() => document.querySelector("#contact form").requestSubmit());
  await waitFor(page, () => document.querySelector(".contact-form-status").textContent.includes("Thanks"));
  check(true, "Formspree HTTP success does not require the custom accepted property");

  await browser.send("Browser.grantPermissions", {
    origin: new URL(fixtureUrl).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  await page.eval(() => document.querySelector(".contact-copy-button").click());
  await waitFor(page, () => document.querySelector(".contact-copy-button").textContent.includes("Copied"));
  check(await page.eval(async () => await navigator.clipboard.readText() === "idmossab@gmail.com"), "Copy writes the email to the actual browser clipboard");

  await page.eval(() => {
    window.__copiedEmail = "";
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.__copiedEmail = text; } } });
    document.querySelector(".contact-copy-button").click();
  });
  await waitFor(page, () => document.querySelector(".contact-copy-button").textContent.includes("Copied"));
  check(await page.eval(() => window.__copiedEmail === "idmossab@gmail.com" && document.querySelector(".contact-copy-status").textContent === "Email address copied."), "Successful copying reports an accessible confirmation");
  await sleep(3100);
  check(await page.eval(() => document.querySelector(".contact-copy-status").textContent === ""), "Copy confirmation clears briefly afterward");
  await page.eval(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw Error("Clipboard denied"); } } });
    document.querySelector(".contact-copy-button").click();
  });
  await waitFor(page, () => document.querySelector(".contact-copy-status").classList.contains("is-manual"));
  check(await page.eval(() => getSelection().toString() === "idmossab@gmail.com" && document.activeElement.classList.contains("email-action") && !document.querySelector(".contact-copy-button").textContent.includes("Copied")), "Clipboard failure selects the mailto text for manual copying without false success");

  await page.eval(() => {
    window.__scrollBehavior = "";
    const original = window.scrollTo.bind(window);
    window.scrollTo = options => { window.__scrollBehavior = options.behavior; original(options); };
    document.querySelector(".contact-back-top").click();
  });
  await waitFor(page, () => scrollY < 2);
  check(await page.eval(() => window.__scrollBehavior === "smooth" && location.hash === "#home" && document.activeElement.classList.contains("brand")), "Back to top scrolls smoothly and restores meaningful keyboard focus");

  const calm = await browser.newPage({ width: 390, height: 844, mobile: true, reducedMotion: true });
  await calm.goto(url, { settleMs: 500 });
  await calm.eval(() => {
    document.querySelector("#contact").scrollIntoView({ behavior: "instant" });
    window.__scrollBehavior = "";
    const original = window.scrollTo.bind(window);
    window.scrollTo = options => { window.__scrollBehavior = options.behavior; original(options); };
  });
  check(await calm.eval(() => getComputedStyle(document.querySelector(".contact-copy")).opacity === "1" && document.getAnimations().length === 0), "Reduced motion leaves Contact content visible and still");
  await calm.eval(() => document.querySelector(".contact-back-top").click());
  check(await calm.eval(() => window.__scrollBehavior === "instant" && scrollY < 2), "Reduced-motion Back to top is immediate");
  check(page.consoleErrors.length === 0 && calm.consoleErrors.length === 0, "Contact interactions produce no uncaught runtime errors");
  writeFileSync(`${output}/checks.json`, JSON.stringify({ url, checks, note: "Formspree endpoint requests intercepted in the browser; no real email sent." }, null, 2));
  console.log(`PASS: ${checks.length} Contact browser checks. Screenshots: ${output}`);
} finally {
  await browser.close();
  await server.close();
}
