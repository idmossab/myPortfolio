# Verification and visual review

19 October 2026. Existing checkout, local implementation. No commit, push,
deployment, or publication was performed.

## Checks actually run

- The existing application was started and inspected before edits. The checkout
  was clean at the start; no applicable AGENTS.md was found.
- `pnpm build`: passed with the original React/Vite stack. No new runtime
  dependency was added. The existing pnpm lockfile is unchanged.
- `pnpm check:browser`: **166 checks passed** against the production preview at
  `http://127.0.0.1:4173/`.
- Five viewports: 1440×900, 1280×720, 768×1024, 390×844, and 320×740. Screenshots of
  Home, Projects, About, and Contact were captured. Desktop, tablet, and phone
  screenshots were opened and compared with the user’s three approved references.
- Checked actual Satoshi loading, exact charcoal/orange identity, heading breaks,
  real section anchors, current-section navigation, header clearance, first-screen
  primary actions, filter results, all project-detail dialogs, real screenshot
  enlargement, nested Escape behavior, focus restoration, body scroll restoration,
  pause/resume, offscreen suspension, reduced motion, and runtime exceptions.
- Added native keyboard input checks: visible skip link, menu focus order, Enter
  activation, access to navigation links, Escape restoration, Contact activation,
  and Tab/Shift-Tab containment in project dialogs. Enter events include their
  character event, which native buttons require in the CDP fixture.
- Reduced motion produced no active animation and retained visible content.
  Document-hidden suspension is implemented with `visibilitychange`; a real
  background-tab lifecycle was not separately automated. Offscreen suspension and
  the user pause/resume control were tested directly.
- A clean font preparation was tested by temporarily moving the local font aside,
  obtaining the original WOFF2 from Fontshare, and comparing it with the original
  archive file. The bytes matched. The font binary remains ignored by Git.
- `git diff --check`: passed. Zero files under `node_modules` are tracked.

The Vite build performs TSX transformation; there is no separate configured
TypeScript type-check command in this project. No Lighthouse/performance score,
WCAG certification, email delivery, or functional installation test of the actual
extensions is claimed. External project/store links were checked as source URLs;
the portfolio does not execute the products themselves.

## Design-skill measurements

The installed scripts were not modified. Raw reports are retained locally under
`.taste-skill/inspect-approved-round1/` and `inspect-approved-round2/`. The final
production inspector report is `inspect-approved-final/report.json`.

Final inspector: **0 FAIL, 3 WARN with eight explicit allowances**. The allowances
are `eyebrow`, `numbering`, `micro-label`, `hairline`, `outlined-box`, `contrast`,
`few-pictures`, and `small-text`.

The first five plus small reference captions match explicit user styling. The
image floor is waived because no honest additional app media is available. The
contrast allowance addresses the moving navigation capsule: its absolutely
positioned dark background is missed by the inspector’s ancestor-background
heuristic. A separate browser assertion verifies the actual capsule is
`rgb(21, 21, 21)` and its text `rgb(244, 241, 235)`. The raw finding is preserved;
it is not a declaration that every color automatically passes accessibility tests.

The three retained warnings are the approved cream palette, the reference’s
range of text sizes, and absence of verified video footage. Unrelated footage
and invented app screens would contradict the brief. The inspector observed
23 moving elements at each of its three widths.

Raw source lint: **21 FAIL, 10 WARN**, exclusively the approved eyebrows,
numbering, dividers, outlined surfaces, the sculpture’s cast shadow, and the real
mobile menu overlay shadow. The original findings are preserved under
`.taste-skill/review/approved-lint.json`; no clean raw-lint result is claimed.
These are documented reference-driven stylistic exceptions, not undisclosed
functional failures.

The inspector’s initial desktop fold can capture an entrance partway through its
animation because headless Chrome defers its first compositor frame. The browser
regression script explicitly triggers that frame and waits before its Home
screenshots, then asserts full opacity. Use `.taste-skill/qa/1440-home.jpg` for
the settled composition. No screenshot was retouched.

## Screenshot critique

These are internal judgments, not external ratings. The skill’s default decorative
caps conflict with the explicit approved design. The cap is reported rather than
redesigning the page to inflate its rubric score.

ROUND 1
Seen in one second: bold orange/white product-builder introduction and a substantial ribbon.
Idea (one sentence): the approved interwoven form brings people, purpose, and product together.
Live thing: real work filters and readable project details; the sculpture has a real pause control.
Layout words by section: hero=split sculpture / process=cream strip / projects=alternating media / about=identity and biography / contact=email and monogram.
Scores: design 7.5 · usability 7.5 · creativity 7 · content 7.5 → overall 7.4 before caps.
Caps applied: raw findings cap 6.0; requested decorative patterns and limited supplied imagery cap 6.5.
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. The real screenshot occupies too little of its wide container (round1 desktop-page-01): use an honest labelled crop, with full originals in the detail dialog.
2. Compact project titles run into their descriptions (round1 mobile-page-01): separate title and description into block-level text with explicit spacing.
3. The phone About blocks are too narrow for comfortable prose (round1 mobile-page-01): stack the supporting blocks.

ROUND 2
Seen in one second: the intended identity now carries into the work and profile sections.
Idea (one sentence): the same fixed reference composition, filled with actual project information.
Live thing: five product entries and one content entry filter correctly and open distinct details.
Layout words by section: hero=split sculpture / process=cream strip / projects=alternating media / about=identity and biography / contact=email and monogram.
Scores: design 8 · usability 8 · creativity 7 · content 7.5 → overall 7.75 before caps.
Caps applied: the same requested styling and imagery caps; raw findings remain until explicit allowances.
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. The project anchor leaves too much space below the header (QA 1440-projects): adjust section padding and anchor scroll margins.
2. The decorative curve crosses the Wortsuche lettering (round2 tablet-page-01): put the curve behind the paper surfaces so it does not intersect their text.
3. The Home entrance is unfinished in the inspector’s initial still (round2 desktop-fold): capture a rendered first frame before waiting in the regression screenshot fixture, then verify full opacity.

ROUND 3
Seen in one second: a coherent charcoal/orange portfolio matching the approved composition.
Idea (one sentence): people, purpose, and product remain the single hero motif, with the real work below.
Live thing: filters, project dialogs, enlarged screenshots, navigation, and pause/resume are functional.
Layout words by section: hero=split sculpture / process=cream strip / projects=alternating media / about=identity and biography / contact=email and monogram.
Scores: design 8 · usability 8 · creativity 7 · content 7.5 → overall 7.75 before caps, **6.5 with the skill’s default caps**.
Caps applied: the explicit numbered/ruled/eyebrow design and fewer than four inline real pictures. These are retained per the user’s specification.
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. Wortsuche remains artwork rather than a real app image (QA 1440-projects / final tablet-page-01): replace it through the central media field when the owner supplies current materials.
2. The actual extension screenshot differs from the reference’s generated concept interface (QA 1440-projects): preserve the real evidence; no fabricated replacement is appropriate.
3. The source sculpture and exact reference font file were not provided (QA 1440-home): the isolated generated sculpture and Satoshi approximate their silhouette and typography; pixel equivalence is not claimed.

The final capped rubric score remains below 7.5 for the reasons above. No further
visual direction changes were made. Missing materials are detailed in
`docs/discovery.md` and were requested in one batch while work continued.
