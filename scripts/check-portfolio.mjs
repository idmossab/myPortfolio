import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  Browser,
  sleep,
} from "./lib/cdp.mjs";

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
      overflow: document.documentElement.scrollWidth > innerWidth,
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
          (e) =>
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
    check(!initial.overflow, `No initial overflow at ${width}px`);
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
        `Visible image assets load in ${id} at ${width}px`,
      );
      await page.screenshot({ path: `${output}/${width}-${id}.jpg` });
    }
    check(page.consoleErrors.length === 0, `No runtime errors at ${width}px`);
    await page
      .send("Target.closeTarget", { targetId: page.targetId })
      .catch(() => {});
  }
  const page = await browser.newPage({ width: 1440, height: 900 });
  await page.goto(url, { settleMs: 1400 });
  check(
    await page.eval(
      () =>
        getComputedStyle(document.querySelector(".nav-active"))
          .backgroundColor === "rgb(21, 21, 21)" &&
        getComputedStyle(document.querySelector("nav [aria-current] .nav-text"))
          .color === "rgb(244, 241, 235)",
    ),
    "Active navigation has warm-white text on the actual dark capsule",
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
  check(
    await page.eval(
      () =>
        document.querySelectorAll(".case-study").length === 2 &&
        document.querySelectorAll(".compact-card").length === 2 &&
        !/TODO|limitation/i.test(document.getElementById("projects").textContent),
    ),
    "Two case studies and two compact cards, no TODO or limitation text",
  );
  check(
    await page.eval(() => {
      const slides = [...document.querySelectorAll(".phone-slide img")];
      return (
        slides.length === 4 &&
        slides.every((i) => i.src.includes("/media/wortsuche/") && i.width && i.height) &&
        document
          .querySelector(".is-phone .play-badge")
          .href.startsWith("https://play.google.com/store/apps/details?id=com.idmossab.wortsuche")
      );
    }),
    "Wortsuche phone shows the four real listing screenshots and the Play badge",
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
    "Carousel dots move to the chosen screenshot",
  );
  check(
    await page.eval(() => {
      const tabs = [...document.querySelectorAll(".browser-tabs [role=tab]")];
      return (
        tabs.map((t) => t.textContent).join() ===
          "Smart Error Inspector,Auto Radio Button,Prayer Timer" &&
        tabs[0].getAttribute("aria-selected") === "true" &&
        [...document.querySelectorAll(".is-browser .link-button.is-primary")].every((a) =>
          a.href.startsWith("https://chromewebstore.google.com/"),
        )
      );
    }),
    "Browser frame has one tab per extension and Chrome Web Store buttons",
  );
  await click(page, ".browser-tabs [role=tab]:nth-child(2)");
  await sleep(500);
  check(
    await page.eval(
      () =>
        document.querySelector(".browser-tabs [role=tab]:nth-child(2)").getAttribute("aria-selected") === "true" &&
        document.querySelector(".is-browser .case-entry-name").textContent === "Auto Radio Button" &&
        document.querySelector(".browser-shot:last-child img").src.includes("auto-radio"),
    ),
    "Clicking a tab switches the screenshot and the text",
  );
  await page.eval(() => document.querySelector(".browser-tabs [aria-selected=true]").focus());
  await press(page, "ArrowRight", "ArrowRight", 39);
  await sleep(500);
  check(
    await page.eval(
      () =>
        document.activeElement.textContent === "Prayer Timer" &&
        document.activeElement.getAttribute("aria-selected") === "true" &&
        document.querySelector(".browser-empty").textContent.includes("Screenshot coming soon"),
    ),
    "Arrow keys move between tabs; Prayer Timer shows a labelled empty state",
  );
  await click(page, ".browser-tabs [role=tab]:first-child");
  await page.eval(() => document.querySelector(".is-browser .case-details").focus());
  await click(page, ".is-browser .case-details");
  await sleep(450);
  check(
    await page.eval(
      () =>
        document.querySelector(".project-panel").open &&
        document.querySelector("#project-dialog-title").textContent ===
          "Chrome extensions" &&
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
        "inspector-console.png,inspector-details.png,inspector-panel.png,auto-radio.png",
    ),
    "Extensions panel uses the four real store screenshots",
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
    await page.eval(() =>
      document.activeElement.classList.contains("dialog-close"),
    ),
    "Tab wraps to the panel close button",
  );
  await page.screenshot({ path: `${output}/1440-project-dialog.jpg` });
  await click(page, ".screenshot-gallery button");
  await sleep(300);
  check(
    await page.eval(
      () =>
        document.querySelector(".image-dialog").open &&
        document.querySelector(".image-dialog>img").naturalWidth === 1280,
    ),
    "Screenshot opens at its original resolution",
  );
  await escape(page);
  check(
    await page.eval(
      () =>
        !document.querySelector(".image-dialog").open &&
        document.activeElement ===
          document.querySelector(".screenshot-gallery button"),
    ),
    "Screenshot Escape restores gallery focus",
  );
  await escape(page);
  await sleep(450);
  check(
    await page.eval(
      () =>
        !document.querySelector(".project-panel").open &&
        document.activeElement ===
          document.querySelector(".is-browser .case-details") &&
        document.body.style.overflow !== "hidden",
    ),
    "Panel Escape restores trigger focus and page scrolling",
  );
  await click(page, ".compact-open");
  await sleep(450);
  check(
    await page.eval(
      () =>
        document.querySelector(".project-panel").open &&
        document.querySelector("#project-dialog-title").textContent ===
          "Content production with AI" &&
        document.querySelector(".project-panel").textContent.includes("DistroKid"),
    ),
    "Compact card opens its own panel",
  );
  await escape(page);
  await sleep(450);
  check(
    await page.eval(() => {
      const values = [...document.querySelectorAll(".stats-row dd")].map((d) =>
        d.getAttribute("aria-label"),
      );
      return values.join() === "2 M+,3,1,2 yrs";
    }),
    "Stats row settles on the real numbers",
  );
  check(
    await page.eval(
      () =>
        [...document.querySelectorAll(".about-path strong")]
          .map((e) => e.textContent)
          .join() === "Physics,Diagnostics,Software,Marketing",
    ),
    "About path lists physics, diagnostics, software, marketing",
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
        document.querySelector(".motion-control").disabled,
    ),
    "Reduced motion keeps all content visible with no running animations",
  );
  check(
    await calm.eval(
      () =>
        [...document.querySelectorAll(".stats-row dd > span")]
          .map((e) => e.textContent)
          .join() === "2,3,1,2",
    ),
    "Reduced motion shows final stats without counting",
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
  await press(keyboard, "Tab", "Tab", 9);
  await press(keyboard, "Tab", "Tab", 9);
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
  await press(keyboard, "Tab", "Tab", 9, 8);
  check(
    await keyboard.eval(
      () => document.activeElement.getAttribute("href") === "#contact",
    ),
    "Expanded navigation links are reachable by keyboard",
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
  await press(keyboard, "Tab", "Tab", 9, 8);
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
  writeFileSync(
    `${output}/checks.json`,
    JSON.stringify({ url, at: new Date().toISOString(), checks }, null, 2),
  );
  console.log(`PASS: ${checks.length} browser checks. Screenshots: ${output}`);
} finally {
  await browser.close();
}
