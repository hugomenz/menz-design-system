# Verification — 2026-11-28

Built with Node 22.19.0, Angular 21.2.26 and Angular CLI/build 21.2.31 (locked dependencies).

- Both Angular libraries compile in partial compilation mode.
- 21 behavior tests pass: lifecycle/cancellation/late events, URL handling, composer/IME, safe text rendering, decisions, consumer-form isolation and broken-image recovery.
- The actual npm tarballs install in an independent temporary Angular workspace. All seven AI components, both foundation APIs and the exported CSS tokens compile there. Packages include MIT license text.
- Studio build prerenders 16 routes with titles, descriptions, canonicals, sitemap and static 404. Initial bundle: 310.24 kB raw; Angular CLI estimated transfer 86.34 kB, excluding lazy chunks. This is a build estimate, not a measured Core Web Vital.
- Browser: all 16 direct routes checked at 1440 px and 390 px; one H1, metadata and no horizontal overflow. No console warnings/errors observed on those routes.
- Visually inspected desktop dark and mobile light presentation. Exercised prompt send, stop, failure/retry, approve/reject/reset, voice listening/processing/denial, image render/failure/retry, theme and accent controls. Synthetic adapters only.
- Keyboard check: composer supports Enter/Shift+Enter; skip link retains a deep route and focuses main content. Motion honors the reduced-motion media query in source. This is a targeted accessibility check, not a full conformance audit.

No model API, microphone capture, customer data, npm publication or production deployment is included. GitHub Pages publication remains an explicit manual action after review.
