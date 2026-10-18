# Verification and visual review

18 October 2026. Local implementation only; no commit, push, or deployment.

## Checks run

- Production build: `pnpm build`, passed.
- Production preview: Vite preview at 127.0.0.1:4173.
- `pnpm check:browser`: **77 checks passed** against the production build.
  Viewports: 1440×900, 1280×720, 768×1024, 390×844, and 320×740.
- Browser checks cover metadata, local font availability, internal destinations,
  horizontal overflow, two-line headlines, the raw/grouped/test walkthrough,
  word reveal/reset, writing suggestion, expandable notes, screenshot modal,
  Escape/focus restoration, metric changes, mobile navigation, email destinations,
  runtime exceptions, and reduced motion. Contact checks inspect mailto behavior;
  they do not send an email or verify email receipt.
- Design source lint on the used application components, content, styles, and
  metadata: **0 FAIL, 0 WARN**.
- Real-Chrome design inspector at 1440, 768, and 390px: **0 FAIL, 1 WARN**.
  Warning: no video. No verified product recording is available, and unrelated
  footage would add atmosphere instead of evidence. The warning is retained.
- `git diff --check`: passed. The existing pnpm lockfile is unchanged.
- Confirmed zero tracked dependency files after untracking node_modules. Installed
  files and the pre-existing Vite cache were retained on disk.
- Additional review of short-desktop product-preview states after a viewport-height
  problem was found. The compact view removes repeated source-location lines from
  the illustrative console and recomposes the word grid.

The first keyboard test omitted the native Escape virtual-key code in CDP. A
separate native-dialog check confirmed Escape and focus restoration with a complete
keyboard event, and the regression script was corrected. The 320px headline check
also caught a long analysis title; it was shortened before the passing run.

QA output is ignored by Git under .taste-skill/qa/, including checks.json and
screenshots of Home, Projects, analysis, About, and Contact at each tested width.
Inspector screenshots/report are under .taste-skill/inspect-final/. Additional
state captures are under .taste-skill/review/.

Build output before gzip is approximately 170 kB JavaScript and 22 kB CSS. These
are bundle sizes, not performance or Lighthouse scores. Fonts and four product
screenshots are self-hosted. No browser performance audit, comprehensive WCAG
audit, external product functional test, or new TypeScript check is claimed.

## Visual critique

The baseline critique is in discovery.md. Scores below are subjective self-review,
using the requested skill rubric, not an independent award or accessibility rating.

ROUND 1

Seen in one second: a product-builder role beside an error-inspection study.

Idea (one sentence): practical product details sit beside the decisions they raise.

Live thing: examine repeated messages, a possible grouping decision, and a proposed test.

Layout words by section: hero=split / projects=index / analysis=comparison /
about=letter / contact=invitation / footer=line.

Scores: design 7 · usability 7 · creativity 7 · content 6.5 → overall 6.0 after caps.

Caps applied: inspector failures remained in this round.

Top three problems (most visible first), each with screenshot and fix:

1. inspect-static/tablet-fold.jpg: the contact title wraps beyond two lines at
   tablet width. Recompose the contact section and consolidate its type roles.
2. inspect-round1/desktop-page-01.jpg: the source link above the next project reads
   like a label for that project. Increase the gap between independent project entries.
3. review/1280-home.jpg: the sidebar's explanation falls below a short laptop
   viewport. Add a compact height composition, preserving controls and the disclaimer.

ROUND 2

Seen in one second: role and interactive evidence on two contrasting flat surfaces.

Idea (one sentence): a noisy vocabulary-related browser session becomes an observation,
decision, and test beside Mossab's product work.

Live thing: switch the reasoning stage and inspect the grouped messages.

Layout words by section: hero=split / projects=index / analysis=comparison /
about=letter / contact=invitation / footer=line.

Scores: design 7.5 · usability 7.5 · creativity 7.3 · content 7 → overall 6.0 after caps.

Caps applied: one inspector failure, caused by headings in closed project notes.

Top three problems (most visible first), each with screenshot and fix:

1. inspect-round2/mobile-page-01.jpg: role and main copy had too many neighboring
   text sizes. Consolidate to five tokenized roles with stronger running text.
2. inspect-round2/desktop-page-01.jpg and inspector report: closed notes introduce
   small headings that compete with the project outline. Set the short note
   paragraphs as labelled prose within their native disclosure.
3. QA 320px check: the analysis headline does not survive the narrowest viewport.
   Change it to “Look beyond the first number.” and retain the full explanation below.

ROUND 3

Seen in one second: Digital Product Builder and a concrete message-inspection example.

Idea (one sentence): Mossab's error inspection, vocabulary, and language-practice
questions become an artifact on one side and an accountable next step on the other.

Live thing: move from raw messages to grouping and a proposed test; additional
project and analysis controls demonstrate the same habit in different contexts.

Layout words by section: hero=split / projects=index / analysis=comparison /
about=letter / contact=invitation / footer=line.

Scores: design 7.5 · usability 8 · creativity 7.3 · content 7 → overall 7.6.

Caps applied: none in the final standard-width inspector run. The no-video warning
is explicitly defended above.

Remaining limitations (no invented evidence fills these gaps):

1. inspect-final/mobile-page-01.jpg: Wortsuche and the language platform have less
   direct visual evidence than Smart Error Inspector. They use labelled studies
   until current media and release/feature facts are supplied.
2. inspect-final/desktop-page-01.jpg: full store screenshots include large areas of
   surrounding browser content. They remain uncropped at least once; a native
   modal allows inspection at a useful size.
3. inspect-final/mobile-page-01.jpg: the analysis comparison is an educational
   example, not a dated case-study result. It needs real exports, a question,
   reporting context, and an observed change before being presented as actual work.

## Sources and design decisions

The selected split-stage direction uses seed 516290237. The approved light/sans/blue
overrides, two section redraws, font-provider issue, and signature interaction are
recorded in ../DESIGN.md. The four authentic store screenshots, their exact media
IDs, and their source pages are recorded in ../public/media/README.md and linked
beside the images. The Hanken Grotesk font license is retained in ../public/fonts/.

No stock photographs, generated product screenshots, invented customers,
testimonials, growth figures, credentials, or delivery outcomes have been added.
The user explicitly authorized editable examples during discovery.
