// Keep Fontshare's original font intact and obtain it directly for this website.
// Font binaries are deliberately excluded from source control (see the bundled FFL).
import { existsSync } from "node:fs";
import { mkdir, writeFile, rename } from "node:fs/promises";
const destination = new URL(
  "../public/fonts/Satoshi-Variable.woff2",
  import.meta.url,
);
if (!existsSync(destination)) {
  const response = await fetch(
    "https://api.fontshare.com/v2/css?f[]=satoshi@variable&display=swap",
    { signal: AbortSignal.timeout(20000) },
  );
  if (!response.ok)
    throw new Error(`Fontshare stylesheet: HTTP ${response.status}`);
  const css = await response.text();
  const normalVariable = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)]
    .map((match) => match[1])
    .find(
      (face) =>
        /font-weight:\s*300 900/.test(face) &&
        /font-style:\s*normal/.test(face),
    );
  const match = normalVariable?.match(
    /url\(['"]?(\/\/cdn\.fontshare\.com\/[^)'"\s]+\.woff2)/,
  );
  if (!match)
    throw new Error(
      "Fontshare did not return the expected Satoshi variable font. See README.md.",
    );
  const font = await fetch(`https:${match[1]}`, {
    signal: AbortSignal.timeout(20000),
  });
  if (!font.ok) throw new Error(`Satoshi font: HTTP ${font.status}`);
  const bytes = new Uint8Array(await font.arrayBuffer());
  if (String.fromCharCode(...bytes.subarray(0, 4)) !== "wOF2")
    throw new Error("Expected an original WOFF2 font.");
  await mkdir(new URL("../public/fonts/", import.meta.url), {
    recursive: true,
  });
  const temporary = new URL(`${destination.href}.download`);
  await writeFile(temporary, bytes);
  await rename(temporary, destination);
  console.log("Prepared original Satoshi variable font from Fontshare.");
}
