import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
import {
  Browser,
  sleep,
} from "./lib/cdp.mjs";

// English strings that differ in German: none of them may remain on the German page.
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "silent" });
const { dictionaries } = await vite.ssrLoadModule("/src/content/i18n.ts");
await vite.close();
const leaves = (value, path = "", out = {}) => {
  if (typeof value === "string") out[path] = value;
  else if (value && typeof value === "object")
    for (const [key, child] of Object.entries(value)) leaves(child, `${path}.${key}`, out);
  return out;
};
const enStrings = leaves(dictionaries.en);
const deStrings = leaves(dictionaries.de);
const deCorpus = Object.values(deStrings).join("\n");
const englishOnly = [
  ...new Set(
    Object.entries(enStrings)
      // Language names are shown in their own language on purpose (language switch).
      .filter(([path, text]) => text.length >= 4 && deStrings[path] !== text && !deCorpus.includes(text) && text !== "English" && text !== "Music") // "Music" is part of the name Mixora Music
      .map(([, text]) => text),
  ),
];

const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/";
const output = ".taste-skill/qa";
mkdirSync(output, { recursive: true });
const browser = await Browser.launch();
const checks = [];
function check(condition, message) {
  assert.ok(condition, message);
  checks.push(message);
}
async function click(page, selector) {
  check(
    await page.eval((selector) => {
      const target = document.querySelector(selector);
      if (!target) return false;
      target.click();
      return true;
    }, selector),
    `Control exists: ${selector}`,
  );
  await sleep(120);
}
async function press(page, key, code, windowsVirtualKeyCode, modifiers = 0) {
  await page.send("Input.dispatchKeyEvent", {
    type: "rawKeyDown",
    key,
    code,
    windowsVirtualKeyCode,
    modifiers,
  });
  if (key === "Enter")
    await page.send("Input.dispatchKeyEvent", {
      type: "char",
      key,
      code,
      windowsVirtualKeyCode,
      text: "\r",
      modifiers,
    });
  await page.send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key,
    code,
    windowsVirtualKeyCode,
    modifiers,
  });
  await sleep(150);
}
async function escape(page) {
  for (const type of ["keyDown", "keyUp"])
    await page.send("Input.dispatchKeyEvent", {
      type,
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
  await sleep(150);
}
async function section(page, id) {
  await page.eval(
    (id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }),
    id,
  );
  await sleep(850);
}
try {
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [768, 1024],
    [390, 844],
    [320, 740],
  ]) {
    const page = await browser.newPage({ width, height, mobile: width < 600 });
    await page.goto(url, { settleMs: 1300 });
    await page.eval(() => document.fonts.ready);
    // Trigger the first compositor frame before waiting for entrance animations.
    await page.screenshot();
    const initial = await page.eval(() => ({
      title: document.title,
      overflow: document.documentElement.scrollWidth > innerWidth
        ? [...document.querySelectorAll("body *")]
            .filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest(".phone-track, .swipe-track, .browser-tabs, .path-stops, .logo-bar"))
            .slice(0, 4)
            .map((e) => `${e.tagName}.${String(e.className?.baseVal ?? e.className).slice(0, 30)}`)
            .join(" ") || "unknown"
        : false,
      font:
        document.fonts.check("900 90px Satoshi") &&
        getComputedStyle(document.querySelector("h1")).fontFamily.startsWith(
          "Satoshi",
        ),
      background: getComputedStyle(document.body).backgroundColor,
      tokens: getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim(),
      email: document.querySelector(".email-action").getAttribute("href"),
      invalidLinks: [...document.querySelectorAll("a")].filter(
        (a) => !a.getAttribute("href") || a.getAttribute("href") === "#",
      ).length,
      brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(
        (a) => !document.getElementById(a.hash.slice(1)),
      ).length,
      longHeadings: [...document.querySelectorAll("h1,h2")]
        .filter(
          // Phone step rows are tall tap targets, not wrapped text.
          (e) =>
            !e.querySelector("button") &&
            e.getBoundingClientRect().height >
            parseFloat(getComputedStyle(e).lineHeight) * 2.15,
        )
        .map((e) => e.textContent),
      images: [...document.querySelectorAll("#home img")].map((i) => i.src),
      visibleAction:
        document.querySelector(".hero-actions a").getBoundingClientRect()
          .bottom <= innerHeight,
      homeLines: [...document.querySelectorAll(".hero-line")].map(
        (e) => e.textContent,
      ),
    }));
    check(
      initial.background === "rgb(21, 21, 21)",
      `Approved charcoal background at ${width}px`,
    );
    check(!initial.overflow, `No initial overflow at ${width}px (${initial.overflow})`);
    check(initial.font, `Satoshi loaded at ${width}px`);
    check(
      initial.tokens.toLowerCase() === "#ff5b35",
      `Approved orange token at ${width}px`,
    );
    check(
      initial.title === "Mossab Idbenkellal — Digital Product Builder",
      `Metadata at ${width}px`,
    );
    check(
      initial.email === "mailto:idmossab@gmail.com",
      `Real contact action at ${width}px`,
    );
    check(
      initial.invalidLinks === 0 && initial.brokenAnchors === 0,
      `All link destinations exist at ${width}px`,
    );
    check(
      initial.longHeadings.length === 0,
      `Headings fit two lines at ${width}px: ${initial.longHeadings.join("; ")}`,
    );
    check(
      initial.images.length === 1 &&
        initial.images[0].includes("ribbon-sculpture"),
      `Only the sculpture appears in Home at ${width}px`,
    );
    check(
      initial.visibleAction,
      `Primary action visible on first screen at ${width}px`,
    );
    check(
      initial.homeLines.join("|") === "Good questions.|Better products.",
      `Approved headline at ${width}px`,
    );
    await sleep(1100);
    if (width === 1440)
      check(
        await page.eval(
          () =>
            getComputedStyle(document.querySelector(".hero-actions"))
              .opacity === "1" &&
            getComputedStyle(document.querySelector(".hero-process"))
              .opacity === "1",
        ),
        "Hero entrances finish at full opacity",
      );
    await page.screenshot({ path: `${output}/${width}-home.jpg` });
    for (const id of ["projects", "about", "contact"]) {
      await section(page, id);
      const state = await page.eval(
        (id) => ({
          overflow: document.documentElement.scrollWidth > innerWidth,
          current: document
            .querySelector("nav a[aria-current]")
            ?.getAttribute("href"),
          target: document
            .querySelector(`#${id} .section-overline, #${id} .contact-title`)
            .getBoundingClientRect().top,
          header: document.querySelector("header").getBoundingClientRect()
            .bottom,
          brokenImages: [...document.querySelectorAll("img")]
            .filter(
              (i) =>
                !i.closest("dialog") &&
                i.loading !== "lazy" &&
                (!i.complete || !i.naturalWidth),
            )
            .map((i) => i.src),
        }),
        id,
      );
      check(!state.overflow, `No overflow in ${id} at ${width}px`);
      check(
        state.current === `#${id}`,
        `Scrolling activates ${id} at ${width}px`,
      );
      check(
        state.target >= state.header - 1,
        `Anchor ${id} clears sticky header at ${width}px`,
      );
      check(
        state.brokenImages.length === 0,
        `Visible image assets load in ${id} at ${width}px: ${state.brokenImages.join().slice(0, 200)}`,
      );
      await page.screenshot({ path: `${output}/${width}-${id}.jpg` });
    }
    await page.eval(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await sleep(200);
    check(
      await page.eval(() => {
        const bar = document.querySelector(".logo-bar").getBoundingClientRect();
        return (
          Math.round(bar.bottom) === innerHeight &&
          bar.width === innerWidth &&
          bar.height === (innerWidth < 768 ? 57 : 65) &&
          document.querySelector(".contact-footer").getBoundingClientRect().bottom <= bar.top &&
          !document.querySelector("#projects .logo-bar")
        );
      }),
      `The logo bar is the last thing on the page at ${width}px`,
    );
    check(page.consoleErrors.length === 0, `No runtime errors at ${width}px`);
    await page
      .send("Target.closeTarget", { targetId: page.targetId })
      .catch(() => {});
  }
  const page = await browser.newPage({ width: 1440, height: 900 });
  await page.goto(url, { settleMs: 1400 });
  check(
    await page.eval(
      () => {
        const active = getComputedStyle(document.querySelector("nav [aria-current]"));
        const idle = getComputedStyle(document.querySelector("nav a:not([aria-current])"));
        const name = getComputedStyle(document.querySelector(".brand-name"));
        const talk = getComputedStyle(document.querySelector(".header-contact"));
        return (
          !document.querySelector(".nav-number, .nav-diamond") &&
          (innerWidth > 1000 ? active.fontSize === "16px" : innerWidth < 768 || active.fontSize === "15px") &&
          active.fontWeight === "600" &&
          active.color === "rgb(244, 241, 235)" &&
          idle.color === "rgba(244, 241, 235, 0.75)" &&
          name.fontSize === "15px" && name.fontWeight === "600" &&
          (innerWidth < 768 || (talk.fontSize === "15px" && talk.fontWeight === "600"))
        );
      },
    ),
    "Readable navbar: 16px/600 links (active 100%, inactive 75%), name and Let's talk 15px/600",
  );
  check(
    await page.eval(() =>
      document.querySelector(".ribbon-scene").classList.contains("is-running"),
    ),
    "Sculpture animation starts",
  );
  await click(page, ".motion-control");
  check(
    await page.eval(
      () =>
        document
          .querySelector(".motion-control")
          .getAttribute("aria-pressed") === "true" &&
        getComputedStyle(document.querySelector(".ribbon-float"))
          .animationPlayState === "paused",
    ),
    "Pause control stops continuous animation",
  );
  await click(page, ".motion-control");
  check(
    await page.eval(
      () =>
        document
          .querySelector(".motion-control")
          .getAttribute("aria-pressed") === "false" &&
        getComputedStyle(document.querySelector(".ribbon-float"))
          .animationPlayState === "running",
    ),
    "Resume control restarts animation",
  );
  await section(page, "projects");
  check(
    await page.eval(
      () =>
        getComputedStyle(document.querySelector(".ribbon-float"))
          .animationPlayState === "paused",
    ),
    "Offscreen sculpture pauses",
  );
  const tabSelected = () =>
    page.eval(() => document.querySelector(".switcher-tab[aria-selected=true] strong")?.textContent);
  const copyTitle = () =>
    page.eval(() => document.querySelector(".switcher-copy h3")?.textContent);
  check(
    await page.eval(
      () =>
        document.querySelector(".switcher.is-pinned") &&
        [...document.querySelectorAll(".switcher-tabs [role=tab]")]
          .map((t) => t.querySelector("strong").textContent)
          .join() === "Mobile apps,Chrome extensions,AI content production,Websites" &&
        document.querySelector("[role=tablist]").getAttribute("aria-orientation") === "vertical" &&
        document.getElementById("project-tabpanel").getAttribute("aria-labelledby") ===
          document.querySelector("[role=tab][aria-selected=true]").id &&
        !/\bTODO\b|limitation/i.test(document.getElementById("projects").textContent),
    ),
    "Pinned switcher has four ARIA tabs and a labelled tabpanel",
  );
  const segments = await page.eval(() => {
    const el = document.querySelector(".switcher-scroller");
    const top = el.getBoundingClientRect().top + scrollY;
    const range = el.offsetHeight - innerHeight;
    return [0, 1, 2, 3].map((i) => top + ((i + 0.5) / 4) * range);
  });
  const seen = [];
  for (const y of segments) {
    await page.eval((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await sleep(700);
    seen.push(await tabSelected());
  }
  check(
    seen.join() === "Mobile apps,Chrome extensions,AI content production,Websites",
    "Scrolling through the section switches projects one by one",
  );
  check(
    await page.eval(() => {
      const sticky = document.querySelector(".switcher-sticky").getBoundingClientRect();
      return sticky.top >= 80 && sticky.top <= 110;
    }),
    "Panel stays pinned below the header while scrolling through",
  );
  check(
    await page.eval(
      () =>
        document.querySelector(".switcher-stage .soon-visual-text")?.textContent === "Coming soon" &&
        !document.querySelector(".switcher-stage img, .switcher-stage .chip"),
    ),
    "Websites shows an honest coming-soon card: no screenshots, no chips",
  );
  await click(page, ".switcher-tab:nth-child(3)");
  await sleep(1800);
  check(
    (await tabSelected()) === "AI content production" &&
      (await page.eval(
        () =>
          document.querySelector(".views-value span").textContent === "2" &&
          document.querySelector(".views-value").getAttribute("aria-label") === "Over 2 million" &&
          !document.querySelector(".switcher-stage .chip"),
      )),
    "Clicking a tab switches; AI content counts up to the real 2M+",
  );
  const cards = () =>
    page.eval(() => [...document.querySelectorAll(".channel-card strong")].map((e) => e.textContent).join());
  const stepLogos = () =>
    page.eval(() =>
      [...document.querySelectorAll(".steps li")]
        .map((li) => [...li.querySelectorAll(".step-tools svg")].map((e) => e.getAttribute("aria-label")).join("+"))
        .join(),
    );
  check(
    (await cards()) === "Mixora Music,DJ Novair" && (await stepLogos()) === "Suno,FFmpeg,DistroKid,YouTube+YouTube Ads",
    "AI content opens on Music: two channels and four steps with tool logos",
  );
  await page.eval(() => document.querySelector(".channels-toggle [aria-selected=true]").focus());
  await press(page, "ArrowRight", "ArrowRight", 39);
  check(
    (await cards()) === "devbashoo,voltoolab,fizzoolab" &&
      (await stepLogos()) === "Claude,Python+Claude Code,FFmpeg,Buffer" &&
      (await page.eval(() => document.activeElement.id === "channels-tab-lessons")),
    "Arrow keys switch to Short lessons: three channels and their own steps",
  );
  check(
    await page.eval(() =>
      [...document.querySelectorAll(".channel-card a")].every((a) => /^https:\/\/[^/]+\/./.test(a.getAttribute("href"))),
    ),
    "Channel icons are links only when they have a real URL",
  );
  // Logo bar: two rows at the very bottom of the page.
  check(
    await page.eval(() => {
      const bar = document.querySelector(".logo-bar");
      return bar.getBoundingClientRect().top >= innerHeight && !bar.classList.contains("is-moving");
    }),
    "Logo bar is out of sight and still until the visitor scrolls down to it",
  );
  await page.eval(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await sleep(500);
  const barRows = () =>
    page.eval(() => [...document.querySelectorAll(".logo-bar-row")].map((r) => r.firstElementChild.getBoundingClientRect().x));
  // Pixels per second of each row; negative = left.
  const barSpeed = () =>
    page.eval(async () => {
      const read = () => [...document.querySelectorAll(".logo-bar-row")].map((r) => r.firstElementChild.getBoundingClientRect().x);
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      const t0 = await frame();
      const from = read();
      let t1 = t0;
      while (t1 - t0 < 600) t1 = await frame();
      return read().map((x, i) => ((x - from[i]) / (t1 - t0)) * 1000);
    });
  const barStill = async () => {
    const from = await barRows();
    await sleep(300);
    return (await barRows()).join() === from.join();
  };
  check(
    await page.eval(() => {
      const bars = document.querySelectorAll(".logo-bar");
      const names = [...document.querySelectorAll(".logo-bar ul:not([aria-hidden]) li")].map(
        (li) => li.textContent || li.querySelector("svg").getAttribute("aria-label"),
      );
      return (
        bars.length === 1 &&
        names.length === 24 &&
        new Set(names).size === 24
      );
    }),
    "One logo bar with 24 tools, no duplicates",
  );
  // A loop restart inside the measurement would look like a jump, so measure again in that case.
  let speeds = await barSpeed();
  if (speeds.some((v) => Math.abs(v) > 100)) speeds = await barSpeed();
  check(
    Math.abs(speeds[0] + 30) < 4 && Math.abs(speeds[1] - 30) < 4,
    `Logo rows move in opposite directions at the same slow speed (${speeds.map((v) => v.toFixed(1)).join(", ")} px/s)`,
  );
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 300, y: 870 });
  await sleep(100);
  const barHovered = await barStill();
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 200 });
  await sleep(100);
  const barLeft = await barStill();
  await click(page, ".logo-bar button");
  const barPaused = await barStill();
  await click(page, ".logo-bar button");
  check(barHovered && !barLeft && barPaused && !(await barStill()), "Both logo rows stop on hover and with the one pause button");
  await click(page, ".switcher-tab:nth-child(3)");
  await sleep(1800);
  await click(page, ".switcher-copy .case-details");
  await sleep(450);
  check(
    await page.eval(() => {
      const rows = [...document.querySelectorAll(".project-panel .channel-list li")];
      return (
        rows.map((li) => li.querySelector("strong").textContent).join() ===
          "Mixora Music,DJ Novair,devbashoo,voltoolab,fizzoolab" &&
        rows.every((li) => {
          const img = li.querySelector("img");
          return img.offsetWidth === 48 && img.getAttribute("src").endsWith(".webp") && li.querySelector("span").textContent;
        })
      );
    }),
    "AI content panel lists the five channels: small WebP logo, name, topic",
  );
  await page.screenshot({ path: `${output}/1440-channels-panel.jpg` });
  await escape(page);
  await sleep(450);
  await page.eval(() => document.querySelector(".switcher-tab[aria-selected=true]").focus());
  await press(page, "ArrowUp", "ArrowUp", 38);
  await sleep(1800);
  check(
    (await tabSelected()) === "Chrome extensions" &&
      (await copyTitle()) === "Chrome extensions" &&
      (await page.eval(() => document.activeElement.id === "project-tab-extensions")),
    "Arrow keys move between project tabs and keep focus",
  );
  check(
    await page.eval(() => {
      const tabs = [...document.querySelectorAll(".browser-tabs [role=tab]")];
      return (
        tabs.map((t) => t.textContent).join() ===
          "Smart Error Inspector,Auto Radio Button,Prayer Timer" &&
        [...document.querySelectorAll(".switcher-copy .link-button.is-primary")].every((a) =>
          a.href.startsWith("https://chromewebstore.google.com/"),
        )
      );
    }),
    "Chrome visual keeps one tab per extension and store buttons",
  );
  await click(page, ".browser-tabs [role=tab]:nth-child(2)");
  await sleep(600);
  check(
    await page.eval(
      () =>
        document.querySelector(".switcher-copy .case-entry-name").textContent === "Auto Radio Button" &&
        document.querySelector(".browser-shot:last-child img").src.includes("auto-radio"),
    ),
    "Extension tab switches the screenshot and the text",
  );
  await page.eval(() => document.querySelector(".browser-tabs [aria-selected=true]").focus());
  await press(page, "ArrowRight", "ArrowRight", 39);
  await sleep(600);
  check(
    await page.eval(
      () =>
        document.activeElement.textContent === "Prayer Timer" &&
        document.querySelector(".browser-shot:last-child img").src.includes("/media/prayer-timer/screen-1.webp") &&
        [...document.querySelectorAll(".switcher-copy a")].some((a) =>
          a.href === "https://chromewebstore.google.com/detail/prayer-timer/dhmckhpkidimmjfhpplhpfapedefgmne",
        ) &&
        !document.querySelector('.switcher-copy a[href*="github.com"]'), // private repo
    ),
    "Prayer Timer tab shows its real listing screenshot and store link, and no link to its private repo",
  );
  await click(page, ".browser-tabs [role=tab]:first-child");
  await sleep(400);
  await page.eval(() => document.querySelector(".switcher-copy .case-details").focus());
  await click(page, ".switcher-copy .case-details");
  await sleep(450);
  check(
    await page.eval(
      () =>
        document.querySelector(".project-panel").open &&
        document.querySelector("#project-dialog-title").textContent === "Chrome extensions" &&
        document.querySelectorAll(".panel-entry").length === 3,
    ),
    "Details open the side panel with every extension",
  );
  check(
    await page.eval(
      () =>
        [...document.querySelectorAll(".project-panel .screenshot-gallery img")]
          .map((i) => i.getAttribute("src").replace("/media/", ""))
          .join() ===
        "inspector-console.png,inspector-details.png,inspector-panel.png,auto-radio.png," +
          "prayer-timer/screen-1.webp,prayer-timer/screen-2.webp,prayer-timer/screen-3.webp,prayer-timer/screen-4.webp",
    ),
    "Extensions panel uses the real store screenshots of all three extensions",
  );
  await press(page, "Tab", "Tab", 9, 8);
  check(
    await page.eval(
      // Native modal: Shift-Tab may leave to the browser (body), never to the inert page.
      () =>
        document.activeElement === document.body ||
        !!document.activeElement.closest(".project-panel"),
    ),
    "Shift-Tab never reaches the page behind the panel",
  );
  await press(page, "Tab", "Tab", 9);
  check(
    await page.eval(() => document.activeElement.classList.contains("dialog-close")),
    "Tab wraps to the panel close button",
  );
  await page.screenshot({ path: `${output}/1440-project-dialog.jpg` });
  await click(page, ".screenshot-gallery button");
  await sleep(300);
  check(
    await page.eval(
      () =>
        document.querySelector(".image-dialog").open &&
        document.querySelector(".image-dialog img").naturalWidth === 1280,
    ),
    "Screenshot opens at its original resolution",
  );
  await escape(page);
  check(
    await page.eval(
      () =>
        !document.querySelector(".image-dialog").open &&
        document.activeElement === document.querySelector(".screenshot-gallery button"),
    ),
    "Screenshot Escape restores gallery focus",
  );
  await escape(page);
  await sleep(450);
  check(
    await page.eval(
      () =>
        !document.querySelector(".project-panel").open &&
        document.activeElement === document.querySelector(".switcher-copy .case-details") &&
        document.body.style.overflow !== "hidden",
    ),
    "Panel Escape restores trigger focus and page scrolling",
  );
  await click(page, ".switcher-tab:first-child");
  await sleep(1800);
  check(
    await page.eval(() => {
      const slides = [...document.querySelectorAll(".phone-slide img")];
      const stage = document.querySelector(".switcher-stage").getBoundingClientRect();
      const phone = document.querySelector(".switcher-stage .phone").getBoundingClientRect();
      return (
        slides.length === 4 &&
        slides.every((i) => i.src.includes("/media/wortsuche/") && i.width && i.height) &&
        phone.height / stage.height > 0.7 &&
        document
          .querySelector(".switcher-copy .play-badge")
          .href.startsWith("https://play.google.com/store/apps/details?id=com.idmossab.wortsuche")
      );
    }),
    "Wortsuche phone is large, shows the four real screenshots and the Play badge",
  );
  await page.eval(() => document.querySelectorAll(".carousel-dots button")[2].click());
  await sleep(900);
  check(
    await page.eval(() => {
      const track = document.querySelector(".phone-track");
      return (
        Math.round(track.scrollLeft / track.clientWidth) === 2 &&
        document.querySelectorAll(".carousel-dots button")[2].getAttribute("aria-current") === "true"
      );
    }),
    "Phone carousel keeps working inside the switcher",
  );
  await page.eval(() => scrollTo({ top: document.getElementById("about").offsetTop, behavior: "instant" }));
  await sleep(400);
  check(
    await page.eval(() => document.querySelector(".switcher-sticky").getBoundingClientRect().bottom < 120),
    "After the section the page continues normally",
  );
  check(
    await page.eval(() => {
      const text = document.body.textContent;
      return (
        !/Goethe|in parallel with|workshop internship|part-time|Germany/.test(text) &&
        document.querySelector(".contact-introduction").textContent.trim() ===
          "Let’s turn a useful idea into a thoughtful digital product." &&
        document.getElementById("contact-message").placeholder === "Tell me a little about your idea..." &&
        document.querySelector(".about-intro").textContent.startsWith("I’m Mossab — a digital product builder")
      );
    }),
    "General wording: CV-only notes removed, original contact text restored",
  );
  check(
    await page.eval(() => {
      const values = [...document.querySelectorAll(".stats-row dd .contact-sr-only")].map((d) => d.textContent);
      return values.join() === "2 M+,3,1,2 yrs";
    }),
    "Stats row settles on the real numbers",
  );
  check(
    await page.eval(
      () =>
        [...document.querySelectorAll(".path-stop strong")]
          .map((e) => e.textContent)
          .join() === "Physics,Diagnostics,Software,Marketing,Digital Products",
    ),
    "About path lists physics, diagnostics, software, marketing, digital products",
  );
  await page.setViewport({ width: 390, height: 844, mobile: true });
  await page.eval(() => scrollTo({ top: 0, behavior: "instant" }));
  await click(page, ".menu-toggle");
  check(
    await page.eval(
      () =>
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
          "true" &&
        getComputedStyle(document.querySelector("nav")).display !== "none",
    ),
    "Mobile menu opens accessibly",
  );
  check(
    await page.eval(() =>
      [...document.querySelectorAll("nav a")].every(
        (a) => a.getBoundingClientRect().height >= 44,
      ),
    ),
    "Mobile navigation has 44px touch targets",
  );
  await escape(page);
  check(
    await page.eval(
      () =>
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
          "false" &&
        document.activeElement === document.querySelector(".menu-toggle"),
    ),
    "Mobile Escape closes menu and restores focus",
  );
  await click(page, ".menu-toggle");
  await click(page, 'nav a[href="#contact"]');
  await sleep(1200);
  check(
    await page.eval(
      () =>
        location.hash === "#contact" &&
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
          "false" &&
        document.querySelector("nav a[aria-current]").getAttribute("href") ===
          "#contact",
    ),
    "Mobile link navigates to Contact and closes the menu",
  );
  const signal = await browser.newPage({ width: 1440, height: 900 });
  await signal.goto(url, { settleMs: 2400 });
  check(
    await signal.eval(
      () =>
        document.querySelector(".signal-name .contact-sr-only").textContent === "Mossab Idbenkellal" &&
        document.querySelector(".signal-letters").getAttribute("aria-hidden") === "true" &&
        getComputedStyle(document.querySelector(".signal-underline")).opacity === "1" &&
        getComputedStyle(document.querySelector(".signal-line g")).opacity === "0" &&
        [...document.querySelectorAll(".signal-letters span")].every((s) => getComputedStyle(s).opacity === "1"),
    ),
    "Signal writes the name, then settles into the underline; the name stays real text",
  );
  await signal.goto(url, { settleMs: 300 });
  check(
    await signal.eval(
      () =>
        !document.querySelector(".signal-line g") &&
        getComputedStyle(document.querySelector(".signal-underline")).opacity === "1",
    ),
    "Signal plays once per visit (sessionStorage)",
  );
  check(
    await signal.eval(() => !document.querySelector(".scroll-gauge")),
    "No scroll gauge on the page",
  );
  const wave = await browser.newPage({ width: 1440, height: 900 });
  await wave.goto(url, { settleMs: 2000 });
  const networkOn = () =>
    wave.eval(() => [...document.querySelectorAll(".is-network")].map((e) => e.textContent).join());
  const letterAt = (i) =>
    wave.eval((i) => {
      const r = document.querySelector(`[data-index="${i}"]`).getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, i);
  const moveTo = async ({ x, y }) => {
    await wave.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y, pointerType: "mouse" });
    await sleep(700);
  };
  check(
    await wave.eval(() => {
      const h1 = document.getElementById("hero-title");
      const dot = document.querySelector(".particle-source");
      const layer = document.querySelector(".fx-layer");
      const core = document.querySelectorAll(".nw-node circle:not(.is-spill)").length;
      return (
        h1.textContent === "Good questions.Better products." &&
        dot.textContent === "." &&
        getComputedStyle(dot).color === "rgba(0, 0, 0, 0)" &&
        layer.getAttribute("aria-hidden") === "true" &&
        getComputedStyle(layer).pointerEvents === "none" &&
        document.querySelectorAll(".wv-arc").length === 4 &&
        core >= 14 && core <= 20
      );
    }),
    "Wave field: real h1 text, period hidden under the particle, aria-hidden layer, 4 arcs, 14–20 nodes",
  );
  check((await networkOn()) === "o", "Idle: the signal builds a network on the o in products");
  await moveTo(await letterAt(26)); // "u"
  check(
    (await networkOn()) === "u" &&
      (await wave.eval(() => document.querySelectorAll('.nw[data-key="26"] .nw-node').length > 10)),
    "Hovering a letter of products moves the network to it",
  );
  await moveTo(await letterAt(0).catch(() => ({ x: 120, y: 320 })).then(() => ({ x: 200, y: 320 })));
  check((await networkOn()) === "u", "Hovering the first line keeps the network on its letter");
  await moveTo({ x: 700, y: 870 });
  const afterLeave = await networkOn();
  check(afterLeave === "o", `Pointer leave returns the network to the o (saw "${afterLeave}")`);
  const arcAt = () => wave.eval(() => document.querySelector(".wv-arc").getAttribute("transform"));
  await wave.eval(() => scrollTo({ top: document.getElementById("about").offsetTop, behavior: "instant" }));
  await sleep(400);
  const parkedArc = await arcAt();
  await sleep(400);
  check(parkedArc === (await arcAt()), "Wave field pauses when the hero is off screen");
  await wave.setViewport({ width: 375, height: 812, mobile: true });
  await wave.eval(() => scrollTo({ top: 0, behavior: "instant" }));
  await sleep(700);
  check(
    await wave.eval(() => {
      const core = document.querySelectorAll(".nw-node circle:not(.is-spill)").length;
      return (
        document.querySelectorAll(".wv-arc").length === 2 &&
        core >= 10 && core <= 12 &&
        document.documentElement.scrollWidth <= innerWidth
      );
    }),
    "Small screens: 2 wave arcs, 10–12 nodes, no horizontal overflow",
  );
  const aboutPage = await browser.newPage({ width: 1440, height: 900 });
  await aboutPage.goto(url, { settleMs: 800 });
  await aboutPage.eval(() => document.getElementById("about").scrollIntoView({ behavior: "instant" }));
  await sleep(900);
  const lesson = () => aboutPage.eval(() => document.querySelector(".path-lesson-overline").textContent);
  check(
    await aboutPage.eval(() => {
      const tabs = [...document.querySelectorAll(".path-stops [role=tab]")];
      return (
        document.getElementById("about-title").textContent === "I like understandinghow things work." &&
        document.querySelector(".about-disciplines").textContent === "Physics / Code / Marketing" &&
        !document.querySelector(".about-languages, .about-background-columns, .about-biography") &&
        tabs.length === 5 &&
        tabs.every((t) => t.querySelector("svg")) &&
        tabs[4].getAttribute("aria-selected") === "true" &&
        tabs[4].classList.contains("is-now") &&
        tabs[4].querySelector(".path-year").textContent === "Now" &&
        getComputedStyle(document.querySelector(".about-identity-card")).position === "sticky" &&
        document.getElementById("about").offsetHeight <= innerHeight + 40
      );
    }),
    "About: new heading and intro, 5 icon stops, Now active, sticky card, fits one viewport",
  );
  check(
    (await lesson()) === "Building today" &&
      (await aboutPage.eval(
        () => document.querySelector(".path-lesson p:last-child").textContent ===
          "I bring these skills together to build useful digital products.",
      )),
    "Path shows the Now lesson (Building today) by default",
  );
  await click(aboutPage, ".path-stops [role=tab]:nth-of-type(1)");
  await sleep(400);
  check(
    (await lesson()) === "Physics" &&
      (await aboutPage.eval(() => getComputedStyle(document.querySelector(".path-stop.is-now .path-icon")).backgroundColor === "rgb(255, 91, 53)")),
    "Clicking a stop shows its lesson; Now stays filled orange",
  );
  const software = await aboutPage.eval(() => {
    const r = document.querySelectorAll(".path-stops [role=tab]")[2].getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await aboutPage.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...software, pointerType: "mouse" });
  await sleep(400);
  check((await lesson()) === "Software", "Hovering a stop shows its lesson");
  await aboutPage.eval(() => document.querySelector(".about-journey-button").focus());
  await click(aboutPage, ".about-journey-button");
  await sleep(500);
  const journey = () =>
    aboutPage.eval(() => ({
      open: document.querySelector(".journey-panel").open,
      tab: document.querySelector(".journey-tabs [aria-selected=true]")?.textContent,
      rows: document.querySelectorAll(".journey-rows li").length,
      expandable: document.querySelectorAll(".journey-row[aria-expanded]").length,
      expanded: [...document.querySelectorAll(".journey-row[aria-expanded=true]")].length,
      detail: document.querySelector(".journey-detail")?.textContent ?? "",
      focus: document.activeElement.className,
    }));
  let state = await journey();
  check(
    state.open && state.tab === "Experience" && state.rows === 3 && state.expandable === 2 && state.focus === "dialog-close",
    "My journey opens a side panel on the Experience tab with focus on Close",
  );
  await click(aboutPage, ".journey-row[aria-expanded]");
  await sleep(400);
  state = await journey();
  check(state.expanded === 1 && state.detail.startsWith("Deliverability"), "Expanding a row shows its detail line");
  await aboutPage.eval(() => document.querySelectorAll(".journey-row[aria-expanded]")[1].click());
  await sleep(400);
  state = await journey();
  check(state.expanded === 1 && state.detail.startsWith("WordPress"), "Only one row is open at a time");
  await aboutPage.eval(() => document.querySelector(".journey-tabs [aria-selected=true]").focus());
  await aboutPage.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  await sleep(300);
  state = await journey();
  check(state.tab === "Education" && state.rows === 5 && state.expandable === 0, "Arrow keys switch to the Education tab");
  await aboutPage.eval(() => document.querySelectorAll(".journey-tabs [role=tab]")[2].click());
  await sleep(300);
  check(
    await aboutPage.eval(
      () =>
        [...document.querySelectorAll(".journey-languages li")]
          .map((li) => li.querySelector(".journey-title").textContent + " " + li.querySelector(".journey-place").textContent)
          .join() === "Arabic Native,German B1,English Intermediate,French Basic" &&
        document.querySelectorAll(".journey-bar").length === 4,
    ),
    "Languages tab shows four pills with level and level bar",
  );
  await escape(aboutPage);
  await sleep(450);
  check(
    await aboutPage.eval(
      () =>
        !document.querySelector(".journey-panel").open &&
        document.activeElement === document.querySelector(".about-journey-button") &&
        document.body.style.overflow !== "hidden",
    ),
    "Escape closes the journey panel and returns focus to its button",
  );
  await aboutPage.setViewport({ width: 375, height: 812, mobile: true });
  await sleep(400);
  check(
    await aboutPage.eval(
      () =>
        getComputedStyle(document.querySelector(".about-identity-card")).position === "static" &&
        document.querySelectorAll(".path-timeline .path-step").length === 5 &&
        document.querySelectorAll(".path-step[aria-expanded=true]").length === 1 &&
        document.documentElement.scrollWidth <= innerWidth,
    ),
    "On phones the card is on top (not sticky) and the path is a vertical timeline with one open step",
  );
  const bar = await browser.newPage({ width: 1440, height: 900 });
  await bar.goto(url, { settleMs: 1200 });
  const marker = () =>
    bar.eval(() => {
      const d = document.querySelector(".nav-disc").getBoundingClientRect();
      const header = document.querySelector(".site-header");
      return {
        x: d.left + d.width / 2,
        links: [...document.querySelectorAll("nav > a")].map((a) => {
          const r = a.getBoundingClientRect();
          return r.left + r.width / 2;
        }),
        active: document.querySelector("nav [aria-current] .nav-label")?.firstChild.textContent,
        scrolled: header.classList.contains("is-scrolled"),
        glass: getComputedStyle(header, "::after").opacity,
        headerTop: header.getBoundingClientRect().top,
      };
    });
  const scrollInSteps = async (target) => {
    const from = await bar.eval(() => scrollY);
    for (let s = 1; s <= 10; s++) {
      await bar.eval((y) => scrollTo({ top: y, behavior: "instant" }), from + ((target - from) * s) / 10);
      await sleep(40);
    }
    await sleep(900);
  };
  let m = await marker();
  check(
    Math.abs(m.x - m.links[0]) < 3 && m.active === "Home" && !m.scrolled && m.glass === "0",
    "Top of page: transparent navbar, marker under 01 Home",
  );
  const mid = await bar.eval(() => {
    const top = (id) => document.getElementById(id).getBoundingClientRect().top + scrollY - 180;
    return (top("projects") + top("about")) / 2;
  });
  await scrollInSteps(mid);
  m = await marker();
  check(
    m.x > m.links[1] + 20 && m.x < m.links[2] - 20 && m.active === "Projects" && m.scrolled && m.glass === "1",
    "Mid-scroll the marker glides between Projects and About; glass background",
  );
  const aboutTop = await bar.eval(() => document.getElementById("about").getBoundingClientRect().top + scrollY - 170);
  await scrollInSteps(aboutTop);
  m = await marker();
  check(Math.abs(m.x - m.links[2]) < 3 && m.active === "About", "At the About section the marker sits under 03 About");
  for (let y = aboutTop; y > aboutTop - 1500; y -= 300) {
    await bar.eval((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await sleep(40);
  }
  for (let y = aboutTop - 1500; y < aboutTop + 600; y += 300) {
    await bar.eval((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await sleep(40);
  }
  await sleep(400);
  check((await marker()).headerTop >= -10, "The navbar never hides while scrolling down or up");
  const contactCenter = await bar.eval(() => {
    const r = document.querySelector('nav a[href="#contact"]').getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  const beforeHover = (await marker()).x;
  await bar.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...contactCenter });
  await sleep(900);
  m = await marker();
  check(
    Math.abs(m.x - m.links[3]) < 3 && m.active !== "Contact" &&
      (await bar.eval(() => {
        const d = document.querySelector(".nav-line path").getAttribute("d");
        return / C/.test(d) && document.querySelector(".nav-track").getAttribute("aria-hidden") === "true";
      })),
    "Hovering Contact pulls the black hole under it (active link unchanged); the line bends around it",
  );
  await bar.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 700, y: 600 });
  await sleep(900);
  m = await marker();
  check(Math.abs(m.x - beforeHover) < 3, "Leaving the links returns the black hole to its scroll position");
  await click(bar, 'nav a[href="#contact"]');
  await sleep(1800);
  m = await marker();
  check(Math.abs(m.x - m.links[3]) < 3 && m.active === "Contact", "Clicking Contact scrolls there and the black hole follows");
  await bar.setViewport({ width: 375, height: 812, mobile: true });
  await bar.eval(() => scrollTo({ top: 0, behavior: "instant" }));
  await sleep(500);
  check(
    await bar.eval(() => getComputedStyle(document.querySelector("nav")).visibility === "hidden"),
    "Closed phone menu is hidden from view and keyboard",
  );
  await click(bar, ".menu-toggle");
  await sleep(500);
  check(
    await bar.eval(() => {
      const links = [...document.querySelectorAll("nav > a")];
      const current = document.querySelector("nav [aria-current]");
      return (
        getComputedStyle(document.querySelector("nav")).visibility === "visible" &&
        links.every((a) => a.getBoundingClientRect().width > innerWidth - 60) &&
        getComputedStyle(current, "::before").content === '""' &&
        getComputedStyle(current, "::before").borderRadius === "50%" &&
        getComputedStyle(links[0].querySelector(".nav-label")).fontSize === "26px" &&
        document.querySelector(".nav-talk").getBoundingClientRect().height >= 44 &&
        document.querySelectorAll(".nav-footer a").length === 4
      );
    }),
    "Phone menu opens full width, stacked (26px), black hole dot on the active link, Let's talk and social icons at the bottom",
  );
  const lang = await browser.newPage({ width: 1440, height: 900 });
  await lang.goto(url, { settleMs: 1000 });
  check(
    await lang.eval(() => document.documentElement.lang === "en" && document.title.includes("Digital Product Builder")),
    "English is the default for an English browser",
  );
  await lang.goto(`${url}?lang=de`, { settleMs: 800 });
  await click(lang, '.header-actions .lang-toggle button[lang="en"]');
  await lang.goto(await lang.eval(() => location.href), { settleMs: 800 });
  check(
    await lang.eval(() => document.documentElement.lang === "en"),
    "A language chosen on a ?lang= link survives a reload",
  );
  await lang.goto(url, { settleMs: 800 });
  await click(lang, '.header-actions .lang-toggle button[lang="de"]');
  await sleep(600);
  check(
    await lang.eval(
      () =>
        document.documentElement.lang === "de" &&
        document.querySelector('meta[name="description"]').content.startsWith("Mossab Idbenkellal ist") &&
        document.querySelector('.header-actions [aria-pressed="true"]').textContent === "DE" &&
        document.getElementById("hero-title").textContent === "Gute Fragen.Bessere Produkte." &&
        localStorage.getItem("portfolio-lang") === "de",
    ),
    "Switching to DE updates <html lang>, meta description and headline without a reload, and is remembered",
  );
  // Collect every visible text and label in German, including tabs, panels and menus.
  const corpus = [];
  const collect = async () =>
    corpus.push(
      await lang.eval(() =>
        [
          document.body.innerText,
          ...[...document.querySelectorAll("[aria-label], [alt], [placeholder], [title]")].flatMap((e) =>
            ["aria-label", "alt", "placeholder", "title"].map((a) => e.getAttribute(a) || ""),
          ),
          document.title,
          document.querySelector('meta[name="description"]').content,
        ].join("\n"),
      ),
    );
  await collect();
  for (let i = 0; i < 4; i++) {
    await lang.eval((i) => document.querySelectorAll(".switcher-tab")[i].click(), i);
    await sleep(1600);
    await collect();
    if (i === 2) {
      await lang.eval(() => document.getElementById("channels-tab-lessons").click());
      await sleep(200);
      await collect();
    }
  }
  await lang.eval(() => document.querySelector(".switcher-tab").click());
  await sleep(1600);
  await lang.eval(() => document.querySelector(".switcher-copy .case-details").click());
  await sleep(500);
  await collect();
  await escape(lang);
  await sleep(400);
  await lang.eval(() => document.querySelectorAll(".switcher-tab")[1].click());
  await sleep(1600);
  for (let i = 0; i < 3; i++) {
    await lang.eval((i) => document.querySelectorAll(".browser-tabs [role=tab]")[i].click(), i);
    await sleep(500);
    await collect();
  }
  await lang.eval(() => document.querySelector(".switcher-copy .case-details").click());
  await sleep(500);
  await collect();
  await escape(lang);
  await sleep(400);
  await lang.eval(() => document.getElementById("about").scrollIntoView({ behavior: "instant" }));
  await sleep(500);
  for (let i = 0; i < 5; i++) {
    await lang.eval((i) => document.querySelectorAll(".path-stops [role=tab]")[i].click(), i);
    await sleep(250);
    await collect();
  }
  await lang.eval(() => document.querySelector(".about-journey-button").click());
  await sleep(500);
  for (let i = 0; i < 3; i++) {
    await lang.eval((i) => document.querySelectorAll(".journey-tabs [role=tab]")[i].click(), i);
    await sleep(300);
    await lang.eval(() => document.querySelectorAll(".journey-row[aria-expanded=false]").forEach((b) => b.click()));
    await sleep(300);
    await collect();
  }
  await escape(lang);
  await sleep(400);
  await lang.eval(() => document.querySelector("#contact form").requestSubmit());
  await sleep(300);
  await collect();
  await lang.setViewport({ width: 375, height: 812, mobile: true });
  await lang.eval(() => scrollTo({ top: 0, behavior: "instant" }));
  await sleep(400);
  await lang.eval(() => document.querySelector(".menu-toggle").click());
  await sleep(500);
  await collect();
  const german = corpus.join("\n");
  const leftovers = englishOnly.filter((text) => german.includes(text));
  check(
    leftovers.length === 0 && englishOnly.length > 150,
    `German page shows no English UI text (${englishOnly.length} English strings checked; left: ${leftovers.slice(0, 5).join(" | ")})`,
  );
  await lang.goto(url, { settleMs: 800 });
  check(
    await lang.eval(() => document.documentElement.lang === "de"),
    "The language choice survives a reload (localStorage)",
  );
  await lang.goto(`${url}?lang=en`, { settleMs: 800 });
  check(await lang.eval(() => document.documentElement.lang === "en"), "?lang=en in the URL overrides the saved choice");
  await lang.eval(() => localStorage.removeItem("portfolio-lang"));
  await lang.goto(url, { settleMs: 500 });
  const pages = await lang.eval(async () => {
    const read = async (path) => new DOMParser().parseFromString(await (await fetch(path)).text(), "text/html");
    const facts = (d) => [
      d.documentElement.lang,
      d.querySelector("link[rel=canonical]").href,
      d.querySelector('meta[property="og:url"]').content,
      d.querySelector("meta[name=description]").content,
    ];
    return { en: facts(await read("/")), de: facts(await read("/de/")) };
  });
  check(
    pages.en.join("|") === `en|https://mossab.online/|https://mossab.online/|${dictionaries.en.meta.description}` &&
      pages.de.join("|") === `de|https://mossab.online/de/|https://mossab.online/de/|${dictionaries.de.meta.description}`,
    "/ and /de/ serve their own language, address and description without JavaScript",
  );
  await lang.goto(`${url}de/#contact`, { settleMs: 1200 });
  check(
    await lang.eval(
      () =>
        document.documentElement.lang === "de" &&
        scrollY > 1000 &&
        document.querySelector("nav [aria-current]").getAttribute("href") === "#contact",
    ),
    "/de/ opens in German, and a shared #contact link lands on Contact",
  );
  await lang.eval(() => localStorage.removeItem("portfolio-lang"));
  // Tablets and phones: controls that have been covered or cut off before.
  for (const width of [820, 1024, 1100]) {
    await lang.setViewport({ width, height: 900 });
    await lang.goto(`${url}?lang=de`, { settleMs: 1000 });
    check(
      await lang.eval(() => {
        const box = (selector) => document.querySelector(selector).getBoundingClientRect();
        const pause = box(".motion-control");
        const range = document.createRange();
        range.selectNodeContents(document.querySelector(".hero-overline"));
        const title = range.getBoundingClientRect();
        return (
          !!document.elementFromPoint(pause.x + pause.width / 2, pause.y + pause.height / 2)?.closest(".motion-control") &&
          pause.right < innerWidth - 10 &&
          title.right < box(".label-people").left
        );
      }),
      `Pause button is clickable and the job title clears the ribbon label at ${width}px`,
    );
  }
  await lang.setViewport({ width: 820, height: 1100 });
  await sleep(500);
  check(
    await lang.eval(
      () =>
        document.querySelectorAll(".swipe-card").length === 4 &&
        document.querySelectorAll(".swipe-dots button").length === 4 &&
        !document.querySelector(".swipe-card[role], .switcher-scroller, .mcard"),
    ),
    "768–899px shows projects as swipe cards with dots, no pinning",
  );
  for (const width of [320, 390, 412]) {
    await lang.setViewport({ width, height: 844, mobile: true });
    await lang.goto(`${url}?lang=en`, { settleMs: 900 });
    check(
      await lang.eval(() => {
        const inside = (e, parent) => e.getBoundingClientRect().right <= parent.getBoundingClientRect().right;
        return (
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll(".z-github")].every((e) => inside(e, e.closest(".z-card"))) &&
          [...document.querySelectorAll(".about-identity-card a")].every((e) => inside(e, e.closest(".about-identity-card")))
        );
      }),
      `GitHub buttons and contact icons stay on screen at ${width}px`,
    );
  }
  await lang.eval(() => localStorage.removeItem("portfolio-lang"));
  const calm = await browser.newPage({
    width: 390,
    height: 844,
    mobile: true,
    reducedMotion: true,
  });
  await calm.goto(url, { settleMs: 800 });
  check(
    await calm.eval(
      () =>
        matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.getAnimations().length === 0 &&
        getComputedStyle(document.querySelector("h1")).opacity === "1" &&
        document.querySelector(".motion-control").disabled &&
        document.querySelectorAll(".logo-bar ul").length === 2 &&
        !document.querySelector(".logo-bar button"),
    ),
    "Reduced motion keeps all content visible with no running animations",
  );
  check(
    await calm.eval(
      () =>
        [...document.querySelectorAll(".stats-row dd > span:not(.contact-sr-only)")]
          .map((e) => e.textContent)
          .join() === "2,3,1,2",
    ),
    "Reduced motion shows final stats without counting",
  );

  const calmArc = await calm.eval(() => document.querySelector(".wv-arc")?.getAttribute("transform"));
  await sleep(400);
  check(
    calmArc &&
      calmArc === (await calm.eval(() => document.querySelector(".wv-arc").getAttribute("transform"))) &&
      (await calm.eval(() => [...document.querySelectorAll(".is-network")].map((e) => e.textContent).join() === "o")),
    "Reduced motion: wave, path and network sit still on the o",
  );

  check(
    await calm.eval(
      () =>
        !document.querySelector(".signal-line g") &&
        getComputedStyle(document.querySelector(".signal-underline")).opacity === "1" &&
        [...document.querySelectorAll(".signal-letters span")].every((s) => getComputedStyle(s).opacity === "1"),
    ),
    "Reduced motion shows the name and underline immediately",
  );

  check(
    await calm.eval(
      () =>
        !document.querySelector(".switcher-scroller") &&
        document.querySelectorAll(".mcard").length === 4 &&
        document.querySelectorAll(".mcard .chips.is-row").length === 2 && // AI content and Websites have no chips
        document.querySelectorAll(".mcard .channel-card").length === 2
    ),
    "Phones show projects as swipeable cards with chips in a row, no pinning",
  );
  const calmDesktop = await browser.newPage({ width: 1440, height: 900, reducedMotion: true });
  await calmDesktop.goto(url, { settleMs: 800 });
  await calmDesktop.eval(() => document.getElementById("projects").scrollIntoView({ behavior: "instant" }));
  await sleep(300);
  check(
    await calmDesktop.eval(async () => {
      if (document.querySelector(".switcher-scroller, .switcher.is-pinned, .tab-progress")) return false;
      document.querySelectorAll(".switcher-tab")[3].click();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return (
        document.querySelector(".switcher-copy h3").textContent === "Websites" &&
        document.getAnimations().filter((a) => a.playState === "running").length === 0
      );
    }),
    "Reduced motion on desktop: no pinning, tabs switch instantly, nothing floats",
  );
  await calmDesktop.eval(() => {
    const top = (id) => document.getElementById(id).getBoundingClientRect().top + scrollY - 180;
    scrollTo({ top: (top("projects") + top("about")) / 2, behavior: "instant" });
  });
  await sleep(300);
  check(
    await calmDesktop.eval(() => {
      const d = document.querySelector(".nav-disc").getBoundingClientRect();
      const a = document.querySelector("nav [aria-current]").getBoundingClientRect();
      return (
        Math.abs(d.left + d.width / 2 - (a.left + a.width / 2)) < 2 &&
        getComputedStyle(document.querySelector(".nav-trail")).opacity === "0" &&
        getComputedStyle(document.querySelector(".nav-ring")).animationName === "none"
      );
    }),
    "Reduced motion: the black hole sits on the active link; no trail, no rotation",
  );

  await calm.screenshot({ path: `${output}/390-reduced-motion.jpg` });
  check(
    page.consoleErrors.length === 0 && calm.consoleErrors.length === 0,
    "Interactions and reduced motion produce no runtime errors",
  );
  const keyboard = await browser.newPage({
    width: 390,
    height: 844,
    mobile: true,
  });
  await keyboard.goto(url, { settleMs: 300 });
  await press(keyboard, "Tab", "Tab", 9);
  check(
    await keyboard.eval(
      () =>
        document.activeElement.classList.contains("skip-link") &&
        document.activeElement.getBoundingClientRect().top >= 0,
    ),
    "First keyboard stop exposes Skip to content",
  );
  // Home link, EN, DE, then the menu button.
  for (let i = 0; i < 4; i++) await press(keyboard, "Tab", "Tab", 9);
  check(
    await keyboard.eval(() =>
      document.activeElement.classList.contains("menu-toggle"),
    ),
    "Mobile menu is in the natural keyboard order",
  );
  await press(keyboard, "Enter", "Enter", 13);
  check(
    await keyboard.eval(
      () =>
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
        "true",
    ),
    "Keyboard Enter opens mobile navigation",
  );
  await press(keyboard, "Tab", "Tab", 9);
  const firstInMenu = await keyboard.eval(() => document.activeElement.getAttribute("href"));
  for (let i = 0; i < 3; i++) await press(keyboard, "Tab", "Tab", 9);
  check(
    firstInMenu === "#home" &&
      (await keyboard.eval(() => document.activeElement.getAttribute("href") === "#contact")),
    "Tab goes from the menu button into the open menu and through its links",
  );
  await escape(keyboard);
  check(
    await keyboard.eval(
      () =>
        document.activeElement.classList.contains("menu-toggle") &&
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
          "false",
    ),
    "Keyboard Escape returns to the menu control",
  );
  await press(keyboard, "Enter", "Enter", 13);
  for (let i = 0; i < 4; i++) await press(keyboard, "Tab", "Tab", 9); // Home, Projects, About, Contact
  await press(keyboard, "Enter", "Enter", 13);
  await sleep(1000);
  check(
    await keyboard.eval(
      () =>
        location.hash === "#contact" &&
        document.querySelector(".menu-toggle").getAttribute("aria-expanded") ===
          "false",
    ),
    "Keyboard activation follows Contact and closes the menu",
  );
  // Zone01 projects: one carousel after the switcher, inside Projects.
  const zSub = await browser.newPage({ width: 1440, height: 900 });
  await zSub.goto(url, { settleMs: 800 });
  await zSub.eval(() => document.querySelector(".zone01").scrollIntoView({ behavior: "instant" }));
  await sleep(1200);
  check(
    await zSub.eval(() => {
      const blocks = [...document.getElementById("projects").children].map((el) => el.className);
      const at = (name) => blocks.findIndex((c) => c.includes(name));
      return (
        at("switcher") > -1 &&
        at("switcher") < at("zone01") &&
        !document.querySelector(".case-study, .engineering, .eng-card, .cs-card") &&
        document.querySelectorAll(".navigation > a").length === 4 &&
        document.querySelectorAll(".switcher-tab").length === 4
      );
    }),
    "Zone01 carousel follows the switcher inside Projects; old blocks gone; nav and tabs unchanged",
  );
  check(
    await zSub.eval(() => {
      const region = document.querySelector(".z-carousel");
      const head = document.querySelector(".z-head").textContent;
      const cards = [...document.querySelectorAll(".z-card")];
      const title = (c) => c.querySelector(".z-open").textContent;
      const team = cards.filter((c) => c.querySelector(".z-team")).map(title);
      const text = document.querySelector(".zone01").textContent;
      return (
        region.getAttribute("role") === "region" &&
        document.getElementById(region.getAttribute("aria-labelledby")).textContent === "Zone01 projects" &&
        head.includes("02.5") &&
        head.includes("Built at Zone01 Oujda") &&
        [...document.querySelectorAll(".z-side button")].map((b) => b.getAttribute("aria-label")).join() ===
          "Previous project,Next project" &&
        cards.map(title).join() === "Social Network,01Blog,Seamstress,LocalServer,0-shell,Make Your Game,Mini Framework,lem-in" &&
        cards.map((c) => c.querySelector(".z-number").textContent).join() === "2.1,2.2,2.3,2.4,2.5,2.6,2.7,2.8" &&
        cards.map((c) => c.querySelector(".z-category").textContent).join("|") ===
          "Full stack · Real-time|Full stack · Java|UX design · Case study|Backend · Networking|Systems · Rust|Front end · Game|Front end · JavaScript|Algorithms · Go" &&
        cards.every((c) => c.querySelector(".z-open").getAttribute("aria-label") === "Details: " + title(c)) &&
        team.join() === "Social Network,LocalServer,0-shell,Mini Framework" &&
        cards.filter((c) => c.querySelector(".z-github")).length === 7 &&
        cards[2].querySelector(".z-shot.is-bare > img")?.getAttribute("src") === "/media/ux/seamstress/cover.webp" &&
        cards.every((c) => c.querySelector(".z-placeholder") || c.querySelector(".z-shot img")) &&
        !/fork|execve|pipes?\b/i.test(text) &&
        document.querySelector(".z-more").href === "https://github.com/idmossab" &&
        document.querySelectorAll(".z-dots button").length === 8 &&
        document.querySelector(".z-dots [aria-current]") === document.querySelector(".z-dots button") &&
        document.querySelector(".z-side.is-prev button").disabled &&
        document.querySelector(".z-track").classList.contains("is-entered") &&
        cards.slice(0, 3).every((c) => getComputedStyle(c).opacity === "1")
      );
    }),
    "Six Zone01 cards in order with numbers, categories, team pills, GitHub buttons, dots and arrows",
  );
  check(
    await zSub.eval(() => {
      const rows = [...document.querySelectorAll(".z-tech")].map((row) =>
        [...row.children].map((li) => (li.classList.contains("is-text") ? "[" + li.textContent + "]" : li.querySelector("img, svg").getAttribute(li.querySelector("img") ? "alt" : "aria-label"))).join(" "),
      );
      const tiles = [...document.querySelectorAll(".z-tile")];
      return (
        rows.join(" | ") ===
          "Go SQLite Next.js TypeScript | Spring Boot Angular PostgreSQL Java | Figma Miro | Java [NIO] [HTTP] | Rust | JavaScript HTML5 CSS3 | JavaScript HTML5 CSS3 | Go" &&
        tiles.every((li) => li.title && li.getBoundingClientRect().width === 44 && getComputedStyle(li).borderRadius === "12px") &&
        [...document.querySelectorAll(".z-tile img, .z-tile svg")].every((el) => el.getBoundingClientRect().width === 26) &&
        [...document.querySelectorAll(".z-tile img")].every((img) => img.complete && img.naturalWidth) &&
        !document.querySelector(".z-tech .lucide") &&
        tiles.every((li) => !li.querySelector("a, button, [tabindex]") && !li.getAttribute("role") && li.tabIndex < 0) &&
        [...document.querySelectorAll('.z-tile img[alt="Java"]')].every((img) => /#ea2d2e/i.test(decodeURIComponent(img.src)))
      );
    }),
    "Card logo rows: full-color logos in 44px tiles with names and tooltips; NIO and HTTP as text tiles",
  );
  check(
    await zSub.eval(
      () =>
        [...document.querySelectorAll(".z-open")].some((b) => b.textContent === "lem-in") &&
        document.querySelectorAll(".z-card").length === document.querySelectorAll(".z-dots button").length,
    ),
    "lem-in is published (no draft flag); dots count every visible card",
  );
  const zVisible = (page) =>
    page.eval(() => {
      const track = document.querySelector(".z-track").getBoundingClientRect();
      const rects = [...document.querySelectorAll(".z-card")].map((c) => c.getBoundingClientRect());
      return {
        full: rects.filter((r) => r.left >= track.left - 1 && r.right <= track.right + 1).length,
        partial: rects.filter((r) => r.left < track.right - 1 && r.right > track.right + 1).length,
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
  let zSeen = await zVisible(zSub);
  check(zSeen.full === 3 && zSeen.partial === 1 && !zSeen.overflow, "1440px: three cards visible, the fourth cut off at the edge");
  check(
    await zSub.eval(() => {
      const zCard = document.querySelectorAll(".z-card")[1];
      zCard.scrollIntoView({ block: "center", behavior: "instant" });
      return [...document.querySelectorAll(".z-github")].every((a) => {
        const r = a.getBoundingClientRect();
        if (r.right > innerWidth) return true;
        return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("a") === a;
      });
    }),
    "Card GitHub buttons sit above the card's click area",
  );
  const zPosition = () =>
    zSub.eval(() => ({
      left: Math.round(document.querySelector(".z-track").scrollLeft),
      step: (() => {
        const c = document.querySelectorAll(".z-card");
        return c[1].offsetLeft - c[0].offsetLeft;
      })(),
      dot: [...document.querySelectorAll(".z-dots button")].findIndex((b) => b.hasAttribute("aria-current")),
    }));
  await click(zSub, ".z-side.is-next button");
  await sleep(900);
  let zPos = await zPosition();
  check(Math.abs(zPos.left - zPos.step) <= 2 && zPos.dot === 1, "Next arrow scrolls one card and moves the dot");
  await zSub.eval(() => [...document.querySelectorAll(".z-dots button")].at(-1).click());
  await sleep(1100);
  check(
    await zSub.eval(() => {
      const t = document.querySelector(".z-track");
      return (
        t.scrollLeft >= t.scrollWidth - t.clientWidth - 2 &&
        [...document.querySelectorAll(".z-dots button")].at(-1).getAttribute("aria-current") === "true" &&
        document.querySelector(".z-side.is-next button").disabled
      );
    }),
    "Last dot scrolls to the end; next arrow disables",
  );
  await zSub.eval(() => document.querySelectorAll(".z-dots button")[0].click());
  await sleep(1100);
  await zSub.eval(() => document.querySelector(".z-open").focus({ preventScroll: true }));
  await press(zSub, "ArrowRight", "ArrowRight", 39);
  await sleep(900);
  zPos = await zPosition();
  check(
    (await zSub.eval(() => document.activeElement === document.querySelectorAll(".z-open")[1])) && zPos.dot === 1,
    "Arrow keys move focus to the next card and scroll it",
  );
  await zSub.eval(() => document.querySelectorAll(".z-dots button")[0].click());
  await sleep(1100);
  // Mouse drag scrolls the track and does not open a panel.
  const zBox = await zSub.eval(() => {
    const r = document.querySelectorAll(".z-card")[1].getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + 60 };
  });
  const zMouse = (type, x, buttons = 1) =>
    zSub.send("Input.dispatchMouseEvent", { type, x, y: zBox.y, button: "left", buttons, clickCount: 1 });
  await zMouse("mousePressed", zBox.x);
  for (let dx = 20; dx <= 300; dx += 20) await zMouse("mouseMoved", zBox.x - dx);
  await zMouse("mouseReleased", zBox.x - 300, 0);
  await sleep(1000);
  zPos = await zPosition();
  check(
    zPos.left > 0 && !(await zSub.eval(() => document.querySelector(".zone01-panel").open)),
    "Mouse drag scrolls the carousel without opening a card",
  );
  await zSub.eval(() => document.querySelectorAll(".z-dots button")[0].click());
  await sleep(1100);
  // Hover tilt follows the pointer (desktop).
  await zSub.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: zBox.x - 100, y: zBox.y, buttons: 0 });
  await sleep(400);
  check(
    await zSub.eval(() => {
      const zCard = document.querySelectorAll(".z-card")[1];
      const ry = parseFloat(zCard.style.getPropertyValue("--ry"));
      const spring = getComputedStyle(zCard.querySelector(".z-tech svg")).fill;
      return zCard.matches(":hover") && Math.abs(ry) > 0 && Math.abs(ry) <= 4 && spring === "rgb(109, 179, 63)";
    }),
    "Hovered card tilts with the pointer (at most 4 degrees) and its logos take their brand colors",
  );
  await zSub.eval(() => document.querySelectorAll(".z-open")[1].focus());
  await zSub.eval(() => document.querySelectorAll(".z-open")[1].click());
  await sleep(500);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      return (
        panel.open &&
        panel.querySelector("h2").textContent === "01Blog" &&
        heads.join() === "Overview,Architecture,Tech stack,Key features,Links" &&
        panel.querySelectorAll(".arch-diagram li").length >= 3 &&
        panel.querySelectorAll(".entry-built li").length === 6 &&
        document.activeElement.className === "dialog-close"
      );
    }),
    "A card opens its side panel: architecture, diagram, stack, features, links",
  );
  await escape(zSub);
  await sleep(450);
  check(
    await zSub.eval(
      () =>
        !document.querySelector(".zone01-panel").open &&
        document.activeElement === document.querySelectorAll(".z-open")[1] &&
        document.body.style.overflow !== "hidden",
    ),
    "Escape closes the panel and returns focus to the card",
  );
  await zSub.eval(() => document.querySelectorAll(".z-open")[4].click());
  await sleep(500);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      return (
        panel.open &&
        heads.join() === "Overview,How it works,Commands,Tech stack,Details worth showing,Scope,My role,Links" &&
        [...panel.querySelectorAll(".command-grid li")].map((li) => li.textContent).join() === "cat,cd,clear,cp,echo,exit,ls,mkdir,mv,pwd,rm,touch" &&
        !/fork|execve|cp -r/i.test(panel.textContent) &&
        panel.textContent.includes("Pipes (|), redirections (>, <) and background job control were not part of this version.") &&
        document.querySelectorAll(".z-card")[4].querySelector(".z-shot.is-bare > img")?.getAttribute("src") === "/media/engineering/0-shell/cover.webp"
      );
    }),
    "0-shell: branded preview; panel with commands grid, details, honest scope and role; no fork/exec or cp -r claims",
  );
  await escape(zSub);
  await sleep(450);
  await zSub.eval(() => document.querySelectorAll(".z-open")[0].click());
  await sleep(500);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      return (
        panel.open &&
        heads.join() === "Overview,Architecture,Tech stack,Key features,Security" &&
        !panel.querySelector("a[href*=github]")
      );
    }),
    "Social Network panel shows no role or GitHub link until they exist",
  );
  await escape(zSub);
  await sleep(450);
  await zSub.eval(() => document.querySelectorAll(".z-open")[2].click());
  await sleep(500);
  await zSub.eval(() => {
    for (const img of document.querySelectorAll(".zone01-panel img, .z-card img")) img.loading = "eager";
  });
  await sleep(900);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const text = panel.textContent;
      const links = [...panel.querySelectorAll(".project-links a")].map((a) => a.href);
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      return (
        panel.open &&
        heads.join() === "Overview,User flow,Key features,Usability test" &&
        [...document.querySelectorAll(".z-card img")].every((i) => i.complete && i.naturalWidth) &&
        !panel.querySelector("img") &&
        text.includes("5 of 5 participants completed the order.") &&
        !/students learned|Sarah|marketing specialist|Idbenkellal/i.test(text + document.querySelector(".zone01").textContent) &&
        links.join() ===
          "https://github.com/idmossab/seamstress,https://www.figma.com/board/59LKDF1IrCMnfB3WnQnCkQ/Untitled?node-id=1-2&t=A2wa5m72gJfTVxXJ-1"
      );
    }),
    "Seamstress card opens the short case study: no photos, test result, links, no Sarah/student wording/file names",
  );
  await escape(zSub);
  await sleep(450);
  // Make Your Game: real cover in the browser frame, no Play button until it is hosted, full case-study panel.
  check(
    await zSub.eval(() => {
      const card = [...document.querySelectorAll(".z-card")].find((c) => c.querySelector(".z-open").textContent === "Make Your Game");
      const img = card.querySelector(".z-shot.is-bare > img");
      const box = card.querySelector(".z-shot").getBoundingClientRect();
      return (
        img?.getAttribute("src") === "/media/engineering/make-your-game/home.webp" &&
        img.complete && img.naturalWidth === 1672 &&
        getComputedStyle(img).objectFit === "contain" &&
        Math.abs(box.width / box.height - 16 / 9) < 0.02 &&
        !card.querySelector(".z-window") &&
        card.querySelector(".z-line").textContent === "Brick Breaker game in plain JavaScript and DOM, without canvas or frameworks." &&
        !card.querySelector(".z-play") &&
        !card.querySelector(".z-team") &&
        card.querySelector(".z-github").href === "https://github.com/idmossab/make-your-game"
      );
    }),
    "Make Your Game card: branded 16:9 preview, uncropped, no extra frame; solo, GitHub link, no Play button until hosted",
  );
  await zSub.eval(() => [...document.querySelectorAll(".z-open")].find((b) => b.textContent === "Make Your Game").click());
  await sleep(500);
  await zSub.eval(() => document.querySelectorAll(".zone01-panel img").forEach((i) => (i.loading = "eager")));
  await sleep(900);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      const text = panel.textContent;
      return (
        heads.join() === "Overview,Architecture,Tech stack,Key features,Performance,Links" &&
        panel.querySelectorAll(".arch-diagram li").length === 5 &&
        !panel.querySelector("img") &&
        text.includes("59.5 FPS") &&
        !text.includes("store listings") &&
        !/transform instead|layout thrashing|canvas-based/i.test(text)
      );
    }),
    "Make Your Game panel: overview, architecture + diagram, features, measured performance, links, no screenshots",
  );
  await escape(zSub);
  await sleep(450);
  check(
    await zSub.eval(() => {
      const card = [...document.querySelectorAll(".z-card")].find((c) => c.querySelector(".z-open").textContent === "lem-in");
      return (
        card.querySelector(".z-shot.is-bare > img")?.getAttribute("src") === "/media/engineering/lem-in/cover.webp" &&
        card.querySelector(".z-number").textContent === "2.8" &&
        !card.querySelector(".z-team")
      );
    }),
    "lem-in card: 2.8, branded 16:9 preview, solo",
  );
  await zSub.eval(() => [...document.querySelectorAll(".z-open")].find((b) => b.textContent === "lem-in").click());
  await sleep(500);
  check(
    await zSub.eval(() => {
      const panel = document.querySelector(".zone01-panel");
      const heads = [...panel.querySelectorAll("h3")].map((h) => h.textContent);
      const text = panel.textContent;
      return (
        heads.join() === "The problem,How it works,Tech stack,Two search strategies,Reliability,Performance,Links" &&
        panel.querySelectorAll(".arch-diagram li").length === 5 &&
        text.includes("511,305") &&
        text.includes("ERROR: invalid data format") &&
        !/checker/i.test(text) &&
        !!panel.querySelector('a[href="https://github.com/idmossab/lem-in"]')
      );
    }),
    "lem-in panel: problem, how it works + diagram, two strategies, reliability, README performance, GitHub",
  );
  await escape(zSub);
  await sleep(450);
  await zSub.setViewport({ width: 768, height: 1024 });
  await sleep(600);
  zSeen = await zVisible(zSub);
  check(zSeen.full === 2 && zSeen.partial === 1 && !zSeen.overflow, "768px: two cards visible, the third peeking");
  await zSub.setViewport({ width: 375, height: 812, mobile: true });
  await sleep(600);
  zSeen = await zVisible(zSub);
  check(zSeen.full === 1 && zSeen.partial === 1 && !zSeen.overflow, "375px: one card visible, the next peeking, no page overflow");
  // Reduced motion: no tilt or zoom, instant scrolling.
  const zCalmZone = await browser.newPage({ width: 1440, height: 900, reducedMotion: true });
  await zCalmZone.goto(url, { settleMs: 800 });
  await zCalmZone.eval(() => document.querySelector(".zone01").scrollIntoView({ behavior: "instant" }));
  await sleep(600);
  await zCalmZone.eval(() => document.querySelector(".z-side.is-next button").click());
  const zInstant = await zCalmZone.eval(() => {
    const c = document.querySelectorAll(".z-card");
    return Math.abs(document.querySelector(".z-track").scrollLeft - (c[1].offsetLeft - c[0].offsetLeft)) <= 2;
  });
  const zCard = await zCalmZone.eval(() => {
    const r = document.querySelectorAll(".z-card")[1].getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + 60 };
  });
  await zCalmZone.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: zCard.x - 100, y: zCard.y, buttons: 0 });
  await sleep(300);
  check(
    zInstant &&
      (await zCalmZone.eval(() => {
        const el = document.querySelectorAll(".z-card")[1];
        return (
          el.matches(":hover") &&
          getComputedStyle(el).transform === "none" &&
          getComputedStyle(el.querySelector(".z-shot img")).transform === "none" &&
          getComputedStyle(el).opacity === "1"
        );
      })),
    "Reduced motion: instant scrolling, no tilt, no zoom, cards visible",
  );
  await zCalmZone.close();
  writeFileSync(
    `${output}/checks.json`,
    JSON.stringify({ url, at: new Date().toISOString(), checks }, null, 2),
  );
  console.log(`PASS: ${checks.length} browser checks. Screenshots: ${output}`);
} finally {
  await browser.close();
}
