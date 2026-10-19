import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  Browser,
  sleep,
} from "../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs";
import {
  waitForSculpture,
  sculptureSnapshot,
  fitsCanvas,
} from "./lib/sculpture-browser.mjs";

const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/";
const output = ".taste-skill/qa-3d";
mkdirSync(output, { recursive: true });
const browser = await Browser.launch();
const checks = [];
function check(value, label) {
  assert.ok(value, label);
  checks.push(label);
}
async function waitFor(page, predicate, label, timeout = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await page.eval(predicate)) return;
    await sleep(100);
  }
  throw new Error(label);
}
async function capture(page, name) {
  await page.screenshot({ path: `${output}/${name}.jpg` });
}
async function load(options = {}) {
  const page = await browser.newPage({ width: 1440, height: 900, ...options });
  await page.goto(url, { settleMs: 200 });
  await page.screenshot();
  await waitForSculpture(page);
  return page;
}
async function close(page) {
  await browser.send("Target.closeTarget", { targetId: page.targetId });
}
async function waitForFallback(page) {
  await waitFor(
    page,
    () =>
      document.querySelector(".ribbon-scene").dataset.renderer === "fallback",
    "Expected graceful image fallback",
  );
  check(
    await page.eval(
      () =>
        getComputedStyle(document.querySelector(".ribbon-fallback")).opacity ===
          "1" &&
        document.querySelector(".ribbon-fallback").naturalWidth === 1404 &&
        document.querySelector(".motion-control").disabled,
    ),
    "Failure keeps the original image visible with an accurate disabled control",
  );
}

try {
  const page = await load();
  const external = [];
  browser.on(page.sessionId, "Network.requestWillBeSent", (e) => {
    if (
      /^https?:/.test(e.request.url) &&
      new URL(e.request.url).origin !== new URL(url).origin
    )
      external.push(e.request.url);
  });
  await page.send("Network.enable");
  const samples = [];
  let next = 0;
  const initial = await sculptureSnapshot(page);
  const targets = [0, Math.PI / 2, Math.PI, Math.PI * 1.5, Math.PI * 2].map(
    (v) => v + initial.angle,
  );
  const started = Date.now();
  while (next < targets.length && Date.now() - started < 35000) {
    const sample = await page.eval(() => ({
      time: performance.now(),
      ...document
        .querySelector(".ribbon-scene canvas")
        .ribbonDiagnostics.snapshot(),
    }));
    samples.push(sample);
    check(
      fitsCanvas(sample.bounds),
      "Sculpture remains fully inside the canvas throughout rotation",
    );
    assert.deepEqual(sample.position, [0, 0, 0], "No orbit or bobbing");
    assert.deepEqual(sample.cameraPosition, initial.cameraPosition);
    assert.deepEqual(sample.cameraQuaternion, initial.cameraQuaternion);
    assert.equal(sample.cameraZoom, initial.cameraZoom);
    for (const i of [1, 4, 6, 9, 12, 13, 14])
      assert.ok(
        Math.abs(sample.matrixWorld[i]) < 1e-9,
        "Turntable rotates only about its own vertical axis",
      );
    assert.equal(sample.matrixWorld[5], 1);
    if (samples.length > 1)
      assert.ok(
        sample.angle >= samples[samples.length - 2].angle,
        "No angle reset at a full revolution",
      );
    if (sample.angle >= targets[next]) {
      await capture(page, `rotation-${next * 90}`);
      console.log(`Captured ${next * 90}°`);
      next++;
    }
    await sleep(150);
  }
  check(
    next === 5,
    "Observed and captured an uninterrupted complete revolution including both sides and the rear",
  );
  const first = samples[0],
    last = samples.at(-1);
  const speed = (last.angle - first.angle) / ((last.time - first.time) / 1000);
  const period = (2 * Math.PI) / speed;
  check(
    Math.abs(period - 25) < 0.6,
    `Measured a ${period.toFixed(2)} second revolution from live transforms and browser time`,
  );
  writeFileSync(
    `${output}/rotation-samples.json`,
    JSON.stringify({ period, samples }, null, 2),
  );
  await page.eval(() => document.querySelector(".motion-control").click());
  await sleep(250);
  const paused = await sculptureSnapshot(page);
  await sleep(700);
  const still = await sculptureSnapshot(page);
  check(
    still.angle === paused.angle && still.renders === paused.renders,
    "Pause freezes both the current angle and continuous rendering",
  );
  check(
    await page.eval(
      () =>
        document
          .querySelector(".motion-control")
          .getAttribute("aria-pressed") === "true" &&
        document
          .querySelector(".motion-control")
          .getAttribute("aria-label")
          .startsWith("Resume"),
    ),
    "Pause icon and accessible state accurately offer Resume",
  );
  await page.eval(() => document.querySelector(".motion-control").click());
  await sleep(350);
  const resumed = await sculptureSnapshot(page);
  check(
    resumed.angle > paused.angle && resumed.angle - paused.angle < 0.16,
    "Resume preserves the angle and discards the idle delta",
  );
  await page.eval(() =>
    document.querySelector("#projects").scrollIntoView({ behavior: "instant" }),
  );
  await sleep(700);
  const off = await sculptureSnapshot(page);
  await sleep(600);
  const offStill = await sculptureSnapshot(page);
  check(
    off.angle === offStill.angle && off.renders === offStill.renders,
    "Offscreen rendering and rotation stop",
  );
  await page.eval(() => scrollTo({ top: 0, behavior: "instant" }));
  await sleep(300);
  const window = await browser.send("Browser.getWindowForTarget", {
    targetId: page.targetId,
  });
  await browser.send("Browser.setWindowBounds", {
    windowId: window.windowId,
    bounds: { windowState: "minimized" },
  });
  await waitFor(
    page,
    () =>
      document.hidden &&
      document.querySelector(".ribbon-scene").classList.contains("is-paused"),
    "Native document visibility change did not suspend the scene",
  );
  await sleep(250);
  const hidden = await sculptureSnapshot(page);
  await sleep(700);
  const hiddenStill = await sculptureSnapshot(page);
  check(
    hidden.angle === hiddenStill.angle &&
      hidden.renders === hiddenStill.renders,
    "A genuinely hidden browser document suspends rotation and rendering",
  );
  await browser.send("Browser.setWindowBounds", {
    windowId: window.windowId,
    bounds: { windowState: "normal" },
  });
  await page.send("Page.bringToFront");
  await sleep(350);
  const visible = await sculptureSnapshot(page);
  check(
    (await page.eval(() => !document.hidden)) &&
      visible.angle > hidden.angle &&
      visible.angle - hidden.angle < 0.18,
    "Restoring document visibility resumes without an idle-time angle jump",
  );
  const rect = await page.eval(() => {
    const r = document
      .querySelector(".hero-introduction")
      .getBoundingClientRect();
    return { x: r.x + 4, y: r.y + 12 };
  });
  await page.send("Input.dispatchMouseEvent", {
    type: "mousePressed",
    button: "left",
    clickCount: 1,
    ...rect,
  });
  await page.send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    buttons: 1,
    x: rect.x + 300,
    y: rect.y,
  });
  await page.send("Input.dispatchMouseEvent", {
    type: "mouseReleased",
    button: "left",
    clickCount: 1,
    x: rect.x + 300,
    y: rect.y,
  });
  check(
    await page.eval(() => getSelection().toString().length > 10),
    "The decorative scene does not block real text selection",
  );
  check(
    page.consoleErrors.length === 0,
    "Rotation, controls, and lifecycle changes have no runtime exceptions",
  );
  check(
    external.length === 0,
    "Rotation and lighting make no external asset requests",
  );
  await close(page);

  for (const [width, height] of [
    [768, 1024],
    [390, 844],
    [320, 740],
  ]) {
    const p = await load({
      width,
      height,
      mobile: width < 600,
      reducedMotion: true,
    });
    const a = await sculptureSnapshot(p);
    await sleep(600);
    const z = await sculptureSnapshot(p);
    check(
      a.angle === 0 && z.angle === 0 && a.renders === z.renders,
      `Reduced motion uses a static real 3D render at ${width}px`,
    );
    check(
      fitsCanvas(z.bounds) &&
        (await p.eval(
          () => document.documentElement.scrollWidth <= innerWidth,
        )),
      `Responsive camera fits the sculpture without horizontal overflow at ${width}px`,
    );
    await capture(p, `${width}-static`);
    if (width === 390) {
      await p.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: 205, y: 650 }],
      });
      for (const y of [620, 580, 540, 500, 460, 420, 380]) {
        await p.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: 205, y }],
        });
        await sleep(20);
      }
      await p.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await sleep(300);
      check(
        await p.eval(() => scrollY > 100),
        "A phone touch gesture over the sculpture scrolls the page normally",
      );
    }
    check(
      p.consoleErrors.length === 0,
      `Static 3D has no runtime exceptions at ${width}px`,
    );
    await close(p);
  }

  // Hold the actual lazy scene request: the introduction and PNG must work alone.
  const loading = await browser.newPage({ width: 1440, height: 900 });
  await loading.send("Network.setCacheDisabled", { cacheDisabled: true });
  const held = [];
  const remove = browser.on(loading.sessionId, "Fetch.requestPaused", (e) =>
    held.push(e.requestId),
  );
  await loading.send("Fetch.enable", {
    patterns: [
      {
        urlPattern: "*RibbonScene*",
        resourceType: "Script",
        requestStage: "Request",
      },
    ],
  });
  await loading.goto(url, { settleMs: 300 });
  await loading.screenshot();
  await waitFor(
    loading,
    () =>
      document.querySelector(".hero-actions a")?.getBoundingClientRect()
        .height > 0,
    "Introduction not available while scene loads",
  );
  await sleep(1200);
  check(
    held.length > 0 &&
      (await loading.eval(
        () =>
          document.querySelector(".ribbon-scene").dataset.renderer ===
            "loading" &&
          getComputedStyle(document.querySelector(".ribbon-fallback"))
            .opacity === "1",
      )),
    "A delayed 3D chunk leaves the PNG and primary actions visible",
  );
  const box = await loading.eval(() => {
    const r = document.querySelector(".ribbon-visual").getBoundingClientRect();
    return [r.x, r.y, r.width, r.height];
  });
  await capture(loading, "loading-fallback");
  remove();
  for (const requestId of held)
    await loading.send("Fetch.continueRequest", { requestId });
  await loading.send("Fetch.disable");
  await waitForSculpture(loading);
  assert.deepEqual(
    await loading.eval(() => {
      const r = document
        .querySelector(".ribbon-visual")
        .getBoundingClientRect();
      return [r.x, r.y, r.width, r.height];
    }),
    box,
  );
  check(true, "Switching from the PNG to WebGL preserves the illustration box");
  await close(loading);

  const chunk = await browser.newPage({ width: 1440, height: 900 });
  await chunk.send("Network.setCacheDisabled", { cacheDisabled: true });
  browser.on(chunk.sessionId, "Fetch.requestPaused", (e) => {
    void chunk.send("Fetch.failRequest", {
      requestId: e.requestId,
      errorReason: "Failed",
    });
  });
  await chunk.send("Fetch.enable", {
    patterns: [{ urlPattern: "*RibbonScene*", resourceType: "Script" }],
  });
  await chunk.goto(url, { settleMs: 300 });
  await chunk.screenshot();
  await waitForFallback(chunk);
  check(
    await chunk.eval(
      () =>
        document.querySelector(".hero-actions a").getAttribute("href") ===
        "#projects",
    ),
    "A failed lazy import keeps navigation and primary actions intact",
  );
  await capture(chunk, "chunk-error-fallback");
  await close(chunk);

  const unavailable = await browser.newPage({
    width: 390,
    height: 844,
    mobile: true,
  });
  await unavailable.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(type,...args){return /^(webgl2?|experimental-webgl)$/.test(type) ? null : get.call(this,type,...args);};`,
  });
  await unavailable.goto(url, { settleMs: 300 });
  await unavailable.screenshot();
  await waitForFallback(unavailable);
  await capture(unavailable, "webgl-unavailable-fallback");
  await close(unavailable);

  const lost = await load();
  check(
    await lost.eval(() => {
      const gl = document
        .querySelector(".ribbon-scene canvas")
        .getContext("webgl2");
      const extension = gl.getExtension("WEBGL_lose_context");
      if (!extension) return false;
      extension.loseContext();
      return true;
    }),
    "Native WebGL context loss was triggered",
  );
  await waitForFallback(lost);
  await capture(lost, "context-loss-fallback");
  await close(lost);
  const runtime = await load();
  await runtime.eval(() => {
    document
      .querySelector(".ribbon-scene canvas")
      .getContext("webgl2").drawElements = () => {
      throw new Error("Injected draw failure");
    };
  });
  await waitForFallback(runtime);
  await capture(runtime, "render-error-fallback");
  await close(runtime);
  writeFileSync(
    `${output}/checks.json`,
    JSON.stringify(
      {
        url,
        at: new Date().toISOString(),
        checks,
        measuredTurnSeconds: period,
      },
      null,
      2,
    ),
  );
  console.log(
    `PASS: ${checks.length} sculpture browser checks (${period.toFixed(2)}s per turn).`,
  );
} finally {
  await browser.close();
}
