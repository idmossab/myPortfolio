import assert from "node:assert/strict";
import { sleep } from "../../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs";

export async function waitForSculpture(page, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const state = await page.eval(
      () => document.querySelector(".ribbon-scene")?.dataset.renderer,
    );
    if (state === "webgl") return;
    assert.notEqual(
      state,
      "fallback",
      "Expected a rendered 3D sculpture, not a silent image fallback",
    );
    await sleep(100);
  }
  throw new Error("3D sculpture did not finish rendering");
}

export async function sculptureSnapshot(page) {
  const snapshot = await page.eval(() =>
    document
      .querySelector(".ribbon-scene canvas")
      ?.ribbonDiagnostics?.snapshot(),
  );
  assert.ok(snapshot, "Live Three.js renderer diagnostics exist");
  return snapshot;
}

export function fitsCanvas(bounds) {
  return (
    bounds.left > -1 && bounds.right < 1 && bounds.bottom > -1 && bounds.top < 1
  );
}
