# Contact form delivery

The Contact section follows the supplied October 2026 reference. It uses the
existing `BrandMark` paths, with the original orange I cap, and the existing
Satoshi and palette tokens. Header, Home, Projects, About, profile links, and
language content are unchanged.

## Formspree configuration

The public endpoint `https://formspree.io/f/xpppakld` is configured as the
adapter's checked-in default. No private API key or additional backend is needed.
`VITE_CONTACT_ENDPOINT` remains available as an override; `.env.example` records
the configured endpoint. An explicitly blank or invalid override disables Send.

`src/lib/contactDelivery.ts` sends a POST with JSON containing `name`, `email`,
and `message`, and requests a JSON response with `Accept: application/json`.
Name remains optional; Email and Message are required. Submission uses fetch
without navigation, cookies, or following redirects.

For Formspree, a successful HTTP response with a valid JSON body and no explicit
error is treated as acceptance, following Formspree's official AJAX contract. The
adapter no longer requires a custom `accepted` field from Formspree. Explicit
errors, non-success HTTP status, malformed responses, network failure, and the
existing 20-second timeout remain errors, preserving the entered text for retry.
Pending requests cannot be duplicated. After success, editing the draft allows
another submission.

The adapter still supports a custom HTTPS endpoint or same-origin route that
returns a successful status and `{ "accepted": true }`. Private credentials for
any such custom service must remain on its server, never in `VITE_` variables.

Official reference: [Formspree's AJAX submission example](https://formspree.io/blog/formspree-ajax/).
Acceptance confirms that Formspree accepted the submission; it does not guarantee
inbox arrival. No live test message was sent to the supplied endpoint.

## Local checks

Build and preview the configured site, then run the browser checks:

```sh
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
CHROME_PATH=/opt/google/chrome/chrome pnpm check:browser
CHROME_PATH=/opt/google/chrome/chrome pnpm check:contact
```

Set `PORTFOLIO_URL` if preview uses a different address. The Contact checks also
start a temporary local Vite instance and intercept requests to the exact
Formspree endpoint in the test browser. The intercepted responses cover
acceptance and failures without sending email or contacting Formspree.
It exercises validation, pending/deduplication, confirmed acceptance, HTTP and
network failures, unconfirmed responses, clipboard success/fallback, keyboard
order, reduced motion, responsive geometry, social destinations, and Back to top.
Screenshots/reports are saved under the ignored `.taste-skill/qa/contact/` folder.

## Visual review and audit scope

Desktop (1586px and 1440px), smaller desktop (1024px), tablet (768px), and phones
(390px and 320px) were reviewed against the attachment. The Contact composition
uses the reference's two-column hierarchy, ivory panel, thin separators, social
rows, lower-left cropped MI, and wrapped phone footer. Button text uses charcoal
on orange for legibility, consistent with the existing portfolio's controls.

The design-skill source lint and whole-page inspector were run. Their generic
style gates do not pass: labels, tracked uppercase text, ivory, and thin rules
are explicit requirements of this reference. Existing numbering, small captions,
image/video counts, and the active-navigation contrast heuristic are outside this
Contact update and are already explained in `DESIGN.md`. No unrelated redesign
was made to satisfy those gates. The measured headings fit two lines, Satoshi
loads, and the browser checks independently verify overflow, focus, link targets,
MI geometry, required-field semantics, and reduced motion.

Formspree is configured. Browser-intercepted acceptance responses test
application behavior only; live inbox delivery has not been verified. Nothing
was deployed.

Verification completed on 22 October 2026: `pnpm build`, all 166 existing
portfolio browser checks, 78 Contact browser checks (including an actual browser
clipboard write/read plus denied-clipboard fallback), and `git diff --check`.
Those initial checks used the production preview and a temporary local fixture.
The subsequent Formspree integration checks use the configured production preview
and browser-intercepted requests; no real submission is sent.

Formspree follow-up verification on 22 October 2026: `pnpm build`, all 166
portfolio checks, 83 Contact checks, and `git diff --check` passed. The additional
checks cover the exact Formspree URL, POST payload and Accept header, staying on
the page, HTTP acceptance without a custom receipt field, 422/429 failures,
malformed responses, and network errors. The production bundle contains the
configured public endpoint. Formspree submissions were intercepted in the test
browser; no live test email was sent.
