# Portfolio fonts

The active family is **Satoshi**, from Indian Type Foundry / Fontshare:
https://www.fontshare.com/fonts/satoshi

`Satoshi-FFL.txt` is the original license included in the official download,
retrieved 19 October 2026. The unmodified normal variable WOFF2 supports weights
300–900. The font is self-hosted for this website, a use explicitly allowed by
the FFL. No subsetting, conversion, or modification is performed.

The font binary is ignored by Git. `scripts/prepare-fonts.mjs` obtains it directly
from Fontshare’s official stylesheet and CDN when missing, before `pnpm dev` or
`pnpm build`. To restore it manually, download Satoshi from the official site and
place the original `Satoshi-Variable.woff2` in this directory. Keep the original
license. A failed download stops the script with an error rather than silently
building with the wrong display font. Once downloaded, visitors request only this
website’s font asset, not Fontshare’s API.

The earlier Hanken Grotesk files and SIL OFL license remain in the checkout but
are not referenced or loaded by this design. They have not been deleted as part
of the redesign.
