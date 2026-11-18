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
          .join() === "Wortsuche,Chrome extensions,AI content production,E-commerce" &&
        document.querySelector("[role=tablist]").getAttribute("aria-orientation") === "vertical" &&
        document.getElementById("project-tabpanel").getAttribute("aria-labelledby") ===
          document.querySelector("[role=tab][aria-selected=true]").id &&
        !/TODO|limitation/i.test(document.getElementById("projects").textContent),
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
    seen.join() === "Wortsuche,Chrome extensions,AI content production,E-commerce",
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
        document.querySelectorAll(".funnel-visual li").length === 3 &&
        document.querySelectorAll(".switcher-stage .chip").length === 2,
    ),
    "E-commerce shows the Ad, Message, Order funnel and its two chips",
  );
  await click(page, ".switcher-tab:nth-child(3)");
  await sleep(1800);
  check(
    (await tabSelected()) === "AI content production" &&
      (await page.eval(
        () =>
          document.querySelector(".stats-visual-value span").textContent === "2" &&
          document.querySelector(".stats-visual-value").getAttribute("aria-label") === "Over 2 million" &&
          document.querySelectorAll(".switcher-stage .chip").length === 3,
      )),
    "Clicking a tab switches; AI content counts up to the real 2M+",
  );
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
        [...document.querySelectorAll(".switcher-copy a")].some((a) =>
          a.href === "https://github.com/idmossab/Prayer-Location",
        ),
    ),
    "Prayer Timer tab shows its real listing screenshot, store and GitHub links",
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
        document.querySelector(".image-dialog>img").naturalWidth === 1280,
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
        [...document.querySelectorAll(".about-languages li")].some((li) => li.textContent.includes("German — B1"))
      );
    }),
    "General wording: CV-only notes removed, original contact text restored",
  );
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
    await signal.eval(() => {
      const g = document.querySelector(".scroll-gauge");
      return getComputedStyle(g).opacity === "0" && g.tabIndex === -1 && g.getAttribute("aria-label") === "Back to top";
    }),
    "Scroll gauge is hidden and unfocusable on the hero",
  );
  await signal.eval(() => scrollTo({ top: document.getElementById("about").offsetTop + 150, behavior: "instant" }));
  await sleep(900);
  check(
    await signal.eval(() => {
      const g = document.querySelector(".scroll-gauge");
      return (
        getComputedStyle(g).opacity === "1" &&
        g.tabIndex === 0 &&
        g.querySelector("text").textContent === "03" &&
        g.querySelector("svg").getAttribute("aria-hidden") === "true" &&
        g.getBoundingClientRect().width === 44
      );
    }),
    "Gauge appears after the hero and shows the current section number",
  );
  await click(signal, ".scroll-gauge");
  await sleep(1500);
  check(await signal.eval(() => scrollY < 5), "Clicking the gauge scrolls back to the top");
  await signal.setViewport({ width: 375, height: 812, mobile: true });
  const covered = [];
  let shownOnPhone = 0;
  const end = await signal.eval(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= end; y += 250) {
    await signal.eval((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await sleep(380);
    const state = await signal.eval(() => {
      const g = document.querySelector(".scroll-gauge");
      if (getComputedStyle(g).opacity !== "1") return null;
      const r = g.getBoundingClientRect();
      const hit = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 3, r.top + 3], [r.right - 3, r.bottom - 3]]
        .flatMap(([x, y]) => document.elementsFromPoint(x, y))
        .find((el) => !g.contains(el) && el.closest("a, button, input, textarea, select, label, [role=tab]"));
      return { width: r.width, hit: hit ? hit.outerHTML.slice(0, 60) : null };
    });
    if (state) {
      shownOnPhone++;
      if (state.width !== 36 || state.hit) covered.push(`${y}: ${state.width} ${state.hit}`);
    }
  }
  check(
    shownOnPhone > 3 && covered.length === 0,
    `On phones the 36px gauge never covers a button, link or form field (${covered.join(" | ")})`,
  );
  await signal.eval(() => scrollTo({ top: document.getElementById("contact").offsetTop + 100, behavior: "instant" }));
  await sleep(500);
  check(
    await signal.eval(() => getComputedStyle(document.querySelector(".scroll-gauge")).opacity === "0"),
    "On phones the gauge steps aside for the contact section",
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
        document.querySelectorAll(".swipe-card").length === 4 &&
        document.querySelectorAll(".swipe-dots button").length === 4 &&
        document.querySelectorAll(".swipe-card .chips.is-row").length === 4,
    ),
    "Under 900px projects are swipe cards with dots, chips in a row, no pinning",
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
        document.querySelector(".switcher-copy h3").textContent === "E-commerce campaigns" &&
        document.getAnimations().filter((a) => a.playState === "running").length === 0
      );
    }),
    "Reduced motion on desktop: no pinning, tabs switch instantly, nothing floats",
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
