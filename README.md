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

- `src/content/portfolio.ts`: typed profile, project descriptions, status, categories,
  source links, About copy, and process descriptions. `group` controls the filters;
  `featured: true` gives a project a large alternating row. Other entries use the
  compact presentation. No framework changes are needed to add another entry.
- A project’s optional `media` contains `src`, `alt`, `width`, and `height`. Put the
  real image in `public/media/` and record its source in that directory’s README.
  Wortsuche currently has a labelled typographic cover. Replace it by adding real
  `media` to its content entry; it then uses the same screenshot presentation.
- `Projects.tsx` controls the rows and filters. `ProjectDialog.tsx` renders project
  details, source links, and real media. `ProductScreenshots.tsx` holds the three
  authenticated store images for Smart Error Inspector and their enlargement dialog.
- `Hero.tsx`, `About.tsx`, and `Contact.tsx` contain the fixed reference headings and
  composition. `RibbonSculpture.tsx` owns animation, pointer tilt, pause state,
  offscreen suspension, and document-visibility suspension.
- `src/styles/portfolio.css`: shared tokens, responsive layouts, and motion.
  `DESIGN.md` explains the visual specification and deliberate skill exceptions.
- CV buttons come from `profile.cv` (English and German PDFs in `public/media/`). Contact delivery uses the configured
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
