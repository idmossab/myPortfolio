# Mossab Id — Digital Product Builder

A React portfolio about useful digital products, product decisions, and analysis.
Built in the existing Vite project. The selected art direction is **Decision / Result**.
See [DESIGN.md](DESIGN.md) for the visual decisions.

## Run locally

Use pnpm and the existing lockfile. Dependencies are already installed in this checkout.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For a production build and preview:

```sh
pnpm build
pnpm preview
```

Open the local URL printed by Vite. No deployment is configured or performed by these commands.
`verifyDepsBeforeRun: false` in the workspace settings prevents pnpm 11 from
attempting an automatic dependency replacement whenever a script starts.

## Update the work

- Edit `src/content/portfolio.ts` for the profile, project descriptions, source links,
  draft decisions, status, walkthrough text, and illustrative analysis dataset.
- Add media under `public/media/`. Keep source records in its README, accurate alt
  text, intrinsic dimensions, and clear captions distinguishing examples from screenshots.
- `ProjectIndex.tsx` renders project descriptions and expandable notes.
- `ProductStage.tsx` contains the three illustrative product interactions. To add
  a new kind of preview, extend that component and the project's ID type in the content file.
- `AnalysisExample.tsx` displays the illustrative metrics and interpretation. Replace
  the sample dataset only with evidence whose dates, definitions, and limitations are documented.
- Change colors, typography, and spacing in `src/styles/portfolio.css`.
- Add the correct CV under `public/` and a working link only once that file is supplied.

The store screenshots are authentic listing images. The interactive studies,
decision notes, and analysis numbers are clearly marked examples. They do not
claim to be the actual app interfaces, completed tests, or real channel performance.

Contact uses the public developer email from the Smart Error Inspector listing,
plus the matching LinkedIn profile. No contact backend or simulated success state is used.

## Browser verification

Build and start `pnpm preview` in one terminal, then run in another:

```sh
pnpm check:browser
```

This requires Node 22+ and an installed Chrome/Chromium/Edge. It uses the retained
zero-dependency browser helper from the project-scoped design skill. Set
`PORTFOLIO_URL` to test another running local server. Screenshots and the check
report are written to `.taste-skill/qa/` (ignored by Git).

The checks cover desktop, short desktop, tablet, and phone layouts (320–1440px),
internal links, overflow, example interactions, project notes, screenshot dialog
and focus restoration, mobile navigation, contact destinations, and reduced motion.
They do not certify WCAG compliance or replace testing the real products.

## Repository notes

`node_modules` was accidentally tracked. Its 65,883 index entries have been removed
while retaining installed files and the existing cache on disk. The dependency
removals are staged; source changes remain uncommitted. No Git history was rewritten.
The existing lockfile is unchanged. Dependencies are not bundled into the source.

The complete requested skill is retained under `.agents/skills/design-taste-frontend/`.
The original source audit is in `docs/discovery.md`; final verification and visual
critique are in `docs/verification.md`.

Still needed for factual case studies: current Wortsuche and platform media, release
status and implemented feature lists, specific decisions/test evidence, a current CV,
and real dated content-analytics evidence if that example is to become a public result.
