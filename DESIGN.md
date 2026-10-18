# Decision / Result

Chosen by Mossab on 18 October 2026. A light portfolio about digital products and
the thinking behind them, serving employment, freelance work, and collaborations.

**Idea:** Mossab's browser errors, German vocabulary, and language-practice questions
become a product on one side and a reasoned next step on the other.

## Composition

- Desktop: a 48/52 split. A scrolling introduction and project index sit beside
  a sticky interactive product study. The examples explain observe → decide → test.
- The analysis example breaks the split into a full-width field, followed by an
  About letter and a dark contact section. No repeated feature-card grid.
- Tablet and phone: introduction, interactive study, project index. Project links
  return to the selected preview. Navigation becomes a labelled disclosure menu.
- Real screenshots retain their full aspect ratio and can be enlarged. Illustrative
  interfaces are explicitly separated from the published product screenshots.

## Type, color, and motion

- Self-hosted Hanken Grotesk, one family. Large role, modest project titles, readable
  running text. White, charcoal, grey surfaces, and a single blue action color.
- CSS custom properties in src/styles/portfolio.css are the design tokens.
- Signature: a user-controlled move from repeated messages to grouped messages and
  a proposed test. No autoplay, forced entry sequence, or scroll interception.
- Motion supports entry, state changes, and button feedback. Content is always
  visible; reduced motion keeps the final composition without travel.

## Content rules

- Digital Product Builder remains the umbrella position; analysis is demonstrated
  through questions and limitations, not an invented analyst qualification.
- Product descriptions use supplied facts or linked public sources. Decision notes
  and analysis data are editable examples, clearly labelled.
- No fabricated clients, testimonials, growth figures, credentials, or live releases.
- AI-assisted implementation is explicit. Proposed tests are not reported outcomes.
- Email and LinkedIn derive from matching public product/profile sources. No form
  simulates delivery. CV is omitted until the correct file is available.

## Skill decisions and exceptions

The design-taste-frontend draw selected split-stage, seed **516290237**.
Its initial serif/blush treatment conflicts with Mossab's approved light,
sans-serif, blue direction, so the approved direction takes precedence.
Hanken Grotesk replaces the initially considered Switzer because Fontshare could
not resolve here. No other font was installed as a project dependency.

Two section redraws: contact-sentence-portrait-links replaces a newsletter/photo
strip because this portfolio needs direct contact and has no newsletter backend;
footer-single-quiet-line replaces a photographic footer because no appropriate
portrait or personal photograph was provided. The contact sentence and direct
links omit the unavailable portrait. The hero adapts the sticky photograph into
the explicitly approved interactive product study. No stock atmosphere is used.

The original skill sheet and its supporting library/scripts remain intact in
.agents/skills/design-taste-frontend/ and .taste-skill/direction.json. This document
records the approved overrides rather than rewriting the installed skill.
