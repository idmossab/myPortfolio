# Approved charcoal / orange portfolio

The user’s three attached reference images and implementation brief dated
19 October 2026 supersede the earlier Decision / Result visual direction.
This implementation follows that fixed specification; no new design draw or
alternative theme was introduced. Employment, freelance work, and collaborations
remain equally welcome.

## Lab-notebook layer (portfolio v2)

The path physics → vehicle diagnostics → software → marketing shares one habit:
test, measure, improve. It is expressed with a single device, a measuring scale
(hairline plus tick marks), used in three places only: the stats row under the
hero, the section headers (`02 Selected work ——— 4 projects`: number, name, rule,
one factual reading), and the Path timeline in About. Project entries are numbered
2.1–2.4 inside section 02. New labels are sentence case with tabular numerals.

- Process: Diagnose / Model / Build / Measure, four columns (2×2 on tablet,
  stacked on phone).
- Stats: real numbers only (2M+ views, 3 extensions, 1 Android app, 2 years in
  email marketing). They count up once over 600ms like an instrument settling;
  with reduced motion the final value is rendered directly.
- Projects are one sticky switcher about a viewport tall: a vertical tab list
  (icon, title, category) on a ruler line, the active project's copy, and a large
  visual on a faint measurement grid with a soft orange glow. The orange indicator
  slides between tabs; a thin bar fills while a project is active. Scrolling
  through the section switches projects; pinning ends with the section.
- Visuals: the real Wortsuche screenshots in a phone carousel (~80% of the panel
  height), the extension screenshots in a browser frame with one tab per extension,
  a stats card counting up to the real 2M+ for AI content, and an Ad → Message →
  Order diagram for e-commerce. Feature chips float 2–4px around each visual.
- Transitions: copy slides up out and in (60ms stagger), the visual crossfades
  with a 0.96 → 1 scale and a small 3D turn, chips leave first and enter last.
  Under 900px projects are swipe cards; with reduced motion nothing pins, floats
  or tilts, and tabs switch instantly.
- Details open a native modal side panel from the right with a blurred backdrop.
- Motion: reveals and the section-rule draw-in run 600ms; hover lifts are
  200–300ms. All of it is disabled by `prefers-reduced-motion`.

## Identity and tokens

| Role | Value |
| --- | --- |
| Main ground | `#151515` |
| Warm-white text / cream surfaces | `#F4F1EB` |
| Orange accent | `#FF5B35` |
| Secondary text | `#B8B6B0` |
| Supporting charcoal | `#191919` |
| Neutral dividers | warm white at 25% opacity |
| Body on cream | `#50504E` |
| Small orange numbers on cream | `#C73616`, darkened for readability |

CSS custom properties live at the top of `src/styles/portfolio.css`. Orange is
reserved for the second display line, arrows, selected filters, process numbers,
and the ribbon. Buttons on orange use dark ink for contrast.

Satoshi is the sole loaded family, from the original unmodified Fontshare variable
WOFF2. Regular copy uses weight 400, navigation and smaller controls 500, buttons
and subheadings 700, and display headings 900. The font is obtained directly for
this website by `scripts/prepare-fonts.mjs`, then served locally. Its binary is
excluded from Git; the original license is retained. Arial is only a failure
fallback. There are no serif headings or stretched text.

## Composition and spacing

- Desktop margins: 4.5% on each side, content capped at 1600px. Stable 92px sticky
  header with MI identity, centered cream capsule, dark moving selection, and
  orange contact arrow. Anchor offsets place the section’s opening text beneath
  the header. The header becomes 82px on smaller desktop/tablet and 76px on phone.
- Home: large two-line white/orange heading on the left, generated isolated ribbon
  on the right. The illustration is a decorative object, never a screenshot of
  the whole reference. People, Purpose, and Product are real HTML labels. Only
  the sculpture appears in Home; all project media lives in Projects.
- The warm-white process band uses four equal columns and neutral separators.
  It becomes 2×2 on tablet and stacks on phone.
- Projects: large two-line heading, supporting sentence, rounded All / Products /
  Content controls. Two alternating rows use a roughly 2:1 media/text ratio with
  44px gaps and subtle horizontal rules. The remaining work uses compact entries.
  The first screenshot is visibly captioned as cropped; full original screenshots
  remain available in project details. Wortsuche’s cover is labelled artwork.
- About: compact 300px cream identity card beside a larger biography and two
  supporting charcoal blocks. Understand / Decide / Improve forms the lower row.
  No unverified CV dates, qualifications, or job titles are introduced.
- Contact: two-line heading, large cream email action, GitHub/LinkedIn, location,
  and a large subdued MI with an orange corner at the bottom right. The motif
  sits behind the content and cannot intercept a pointer.
- At 800px and below the hero and project rows stack. At 700px and below the
  navigation becomes a labelled disclosure. Phone margins are 20px, or 16px at
  380px and below. About blocks stack to preserve body readability. Headings retain
  deliberate two-line breaks at the five tested widths, including 320px.

## Motion and interaction

- Hero text rises 15px with opacity over 600ms; the lines, introduction, controls,
  and process have a small stagger. There is no loading screen.
- The raster ribbon drifts 7px and oscillates by about one degree over ten seconds.
  Its parent responds to pointer position by at most one additional degree. It
  does not simulate full 3D rotation. A 44px pause control actually suspends motion.
- IntersectionObserver suspends offscreen animation. `visibilitychange` suspends
  it while the document is hidden. Pending pointer frames are cancelled on cleanup.
- Motion animates the navigation selection with a 280ms layout transition.
  Buttons have small arrow feedback. Section entrances move 15px over 600ms once.
  Content has no permanently hidden default state.
- `prefers-reduced-motion` disables CSS motion and transitions and uses Motion’s
  user preference setting. The sculpture remains visible and the pause control
  explains that motion is disabled by preference.
- Filters use pressed-state buttons. Project details and screenshot enlargement
  use native modal dialogs, with Escape, focus restoration, and scroll locking.
  Nested screenshot closing is kept separate from closing the project.

## Applying design-taste-frontend

The skill was read and its real-browser inspector and screenshot critique were
used. Its generic bans are subordinate to the approved images. The following
patterns are intentional and must not be removed to satisfy a stylistic meter:
rounded navigation, orange/cream palette, eyebrow labels, process numbering,
small tracked category labels, subtle rules, the About blocks’ outlines, and
reference-sized captions. The sculpture’s small cast shadow is part of its material
presentation; the mobile menu shadow belongs to a real overlay.

The image-count floor and request for footage cannot justify adding unrelated
pictures or invented app screens. No verified recording has been provided.
The inspector’s contrast finding for the active navigation text is a measurement
limitation: the dark moving capsule is an absolutely positioned sibling behind
that text, so its background is missed by the ancestor-color heuristic. The
rendered colors are warm white on charcoal, independently checked in browser QA.
Raw findings remain recorded; exceptions are documented rather than editing the
installed inspector or disguising the approved visual patterns.

## Fidelity limits

The sculpture is a faithful new isolated render, not the original source model.
Satoshi approximates the supplied raster reference’s grotesk typography. Real
Smart Error Inspector media replaces the generated concept interface. Wortsuche’s
actual interface is unavailable, so its labelled cover preserves the presentation
container without pretending to be product evidence. Exact pixel equivalence is
not claimed. Current media/release gaps are listed in `docs/discovery.md`.
