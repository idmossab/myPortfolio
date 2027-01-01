# Mossab Id — Digital Product Builder

A single-page React portfolio implementing Mossab’s approved charcoal, warm-white,
and orange references. Home, Projects, About, and Contact share the same visual
system. The existing Vite, TSX, pnpm, and Motion stack is retained.

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. The first run obtains the original Satoshi variable
webfont directly from Fontshare. Later runs use the local file. Node 22+ is needed
for the font preparation and browser-check scripts. An internet connection is
required once if the font file is absent. See `public/fonts/README.md` for licensing
and recovery instructions. No deployment or publication is performed.

```sh
pnpm build
pnpm preview
```

## Update the portfolio

- `src/content/portfolio.ts`: typed profile, About copy, process, stats, and projects.
  Each project has a `visual` (`phone`, `browser`, `channels`, `soon`), a tab label
  and icon, floating `chips`, and `entries` (one per product: problem, three
  "built" bullets, optional result, links, real screenshots). Link `kind` `play`
  renders the official Google Play badge, `store` a primary Chrome Web Store button,
  `github` a secondary button. Put images in `public/media/` and record their source
  in that directory's README.
- `Projects.tsx`: the project switcher. At 900px and wider it is one sticky panel
  (tabs, copy, visual) pinned while the section scrolls; scroll, clicks and arrow
  keys switch projects. With reduced motion it is a plain tab panel; under 900px
  it becomes swipe cards with dots. `ProjectVisuals.tsx` holds the phone carousel,
  browser frame, AI channel cards and chips. `ProjectDialog.tsx` is the side
  panel; `ProductScreenshots.tsx` is its gallery with native enlargement.
- AI content channels: names, images and URLs are in `channels` (`src/content/portfolio.ts`);
  an empty URL shows the icon without a link. Tool logos are in `projects/aiTools.ts`.
- `LogoBar.tsx`: the two logo rows at the very bottom of the page (AI tools from
  `projects/aiTools.ts`, coding tools from `zone01/logos.ts`).
- `Hero.tsx`, `About.tsx`, and `Contact.tsx` contain the fixed reference headings and
  composition. `RibbonSculpture.tsx` owns animation, pointer tilt, pause state,
  offscreen suspension, and document-visibility suspension.
- `src/styles/portfolio.css`: shared tokens, responsive layouts, and motion.
  `DESIGN.md` explains the visual specification and deliberate skill exceptions.
- Contact delivery uses the configured
  public Formspree endpoint; see `docs/contact-delivery.md` for overrides and
  checks. The email action also uses `mailto:idmossab@gmail.com`.

The real product images are distinct from the decorative generated ribbon and the
labelled Wortsuche cover. Missing app media and public release/content links are
recorded in `docs/discovery.md`. No fabricated performance statistics, affiliations,
clients, or employment titles are included.

## Verify

Start the production preview, then run:

```sh
pnpm check:browser
```

Set `PORTFOLIO_URL` to use a different running local server. The checks require an
installed Chrome/Chromium/Edge and use the CDP helper in `scripts/lib/cdp.mjs`. Reports and screenshots go to `.taste-skill/qa/`, ignored by Git.
They cover five viewport sizes, real anchors and active navigation, filters,
project dialogs, native screenshot enlargement, keyboard closing/focus restoration,
mobile navigation, continuous-motion controls, offscreen suspension, and reduced
motion. See `docs/verification.md` for the checks actually run and their limits.

`pnpm-lock.yaml` is retained. Runtime dependencies are limited to what `src/`
imports: React, Motion, lucide-react, and three.js with its React bindings.
Run `pnpm typecheck` for a TypeScript check.
