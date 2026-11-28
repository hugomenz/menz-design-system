# Verification — 2026-11-28

## Direct website demos and Pages publication

Post-deployment follow-up: the first public build exposed an English header/footer until hydration on localized direct links. Initialize the navigation locale from Angular Location before the first NavigationEnd event. Static validation now checks the prerendered header's documentation locale. The follow-up build passes with 314.12 kB initial raw / 87.86 kB estimated transfer excluding lazy chunks. PR #1's Linux verification (46167048671) and initial Pages deployment (46167290242) both passed, including 28 Storybook checks; the correction is delivered through a separate PR and the same CI/deployment gates.

The entries below this section describe earlier checkpoints. The repository owner explicitly authorized GitHub Pages publication on 2026-11-28.

- Home (`/`, `/de/`, `/es/`) and the three documentation routes embed the actual Angular demo directly. Four modes cover chat, approval, voice and image; all demo copy and component labels follow the page locale. Storybook remains supplementary and is not bundled into the landing page.
- Combined Studio/Storybook build passes: 24 canonical routes, 26 prerendered entries including redirects, six embedded-demo pages and 28 stories. Build validation rejects localhost href/src values and checks localized rendered demos and language alternates. Initial bundle is 314.09 kB raw, estimated transfer 87.85 kB excluding lazy chunks; not a Core Web Vitals measurement.
- Local format and story type checks, all 23 library tests and independent tarball-consumer compilation pass. Angular needed execution outside the Windows sandbox because esbuild could not read ancestor directories under isolation.
- The Windows Storybook test-runner fails before executing tests because its generated testMatch mixes path separators; duplicate-package haste-map warnings are also present. This is not a passing local Storybook run. Linux CI must run all 28 story/interaction/accessibility checks before merge, and the Pages workflow repeats them before deployment.
- Browser checks at measured 1184 px and in a measured 390 × 844 same-origin frame covered all nine localized home/docs/changelog routes: correct language, heading, canonical, four alternates and no horizontal overflow. Frames are temporary ignored build output, not source or a CI artifact. This checks responsive layout, not physical mobile hardware.
- Spanish home: primary CTA stays on the page, header language survives the hash, chat stop and error/retry complete, reject/reset/approve update their states, voice listen/stop/transcription and permission denial render, image render/error/retry loads the local SVG. Mobile keyboard Enter submits and completes. No model, microphone or external write is connected. No errors observed in the main browser tab during these checks.
- Public publication status, final SHA and Actions receipts are recorded on PR #1 after deployment. Packages remain unpublished on npm.

Built with Node 22.19.0, Angular 21.2.26 and Angular CLI/build 21.2.31 (locked dependencies).

- Both Angular libraries compile in partial compilation mode.
- 21 behavior tests pass: lifecycle/cancellation/late events, URL handling, composer/IME, safe text rendering, decisions, consumer-form isolation and broken-image recovery.
- The actual npm tarballs install in an independent temporary Angular workspace. All seven AI components, both foundation APIs and the exported CSS tokens compile there. Packages include MIT license text.
- Studio build prerenders 16 routes with titles, descriptions, canonicals, sitemap and static 404. Initial bundle: 310.24 kB raw; Angular CLI estimated transfer 86.34 kB, excluding lazy chunks. This is a build estimate, not a measured Core Web Vital.
- Browser: all 16 direct routes checked at 1440 px and 390 px; one H1, metadata and no horizontal overflow. No console warnings/errors observed on those routes.
- Visually inspected desktop dark and mobile light presentation. Exercised prompt send, stop, failure/retry, approve/reject/reset, voice listening/processing/denial, image render/failure/retry, theme and accent controls. Synthetic adapters only.
- Keyboard check: composer supports Enter/Shift+Enter; skip link retains a deep route and focuses main content. Motion honors the reduced-motion media query in source. This is a targeted accessibility check, not a full conformance audit.

No model API, microphone capture, customer data, npm publication or production deployment is included. The original 16-route checks above describe the baseline before the documentation extension below.

## Storybook and language extension

- Storybook 10.6.9 with the stable Angular Webpack builder, built against the actual packages. 28 stories and manual public input/output tables; no copied component implementations.
- Six new prerendered documentation/changelog routes in English, German and Spanish, with reciprocal hreflang and canonicals. Build checks cover 22 canonical routes (24 prerendered entries including two redirects).
- All seven AI components accept `locale`. 23 library behavior tests pass, including runtime language changes and preserving explicit text overrides/drafts. Independent tarball consumer compilation, story type checking and formatting pass locally.
- Combined build passes. Studio initial bundle: 313.15 kB raw, estimated 87.71 kB transfer excluding lazy chunks. Storybook has a separate 2.04 MiB preview entry and larger docs/a11y chunks; these are not loaded by the studio landing page. These are build sizes, not measured Core Web Vitals.
- PR/Pages workflows now run Chromium story rendering, the composer interaction and accessibility-addon checks before artifact upload/deployment. CI execution and the final desktop/mobile browser evidence are recorded in the follow-up verification entry.
- Pages is configured to publish only from main after the approved merge or manual dispatch. No deployment has occurred.

## Final extension verification

- Linux CI [46157830585](https://github.com/hugomenz/menz-design-system/actions/runs/46157830585) passes at implementation commit `bcae39947140630badeaae6c6457a9340937b10d`: clean install, format, story type check, combined build, 23 library tests, independent tarball consumer and 28 Chromium story-render/accessibility checks. The composer interaction runs in CI. Every component story also asserts nonempty rendered component content, guarding against standalone-import omissions.
- All six new direct routes were inspected at 1440 px and at a measured 390 × 844 content viewport, with correct language, heading, canonical and four alternate links; no horizontal page overflow. The narrow check used a same-origin iframe harness because the browser's viewport override did not resize the target tab. It is responsive-layout evidence, not mobile-device or touch emulation. Spanish docs/changelog screenshots were inspected; switching the narrow changelog to German updates the active language, heading and navigation.
- Storybook: the Spanish documentation link retains its locale; chat controls update the rendered assistant label, changing to German preserves that custom value, and public API tables are visible. The Spanish composer interaction reports PASS, including submit and draft clearing. Spanish microphone-denial text and the completed local SVG image render correctly. No real microphone or model request occurs.
- No console errors were observed in the Storybook tab. One upstream Storybook warning notes a future required PopoverProvider ariaLabel. The local iframe QA harness logged one unassigned MutationObserver error during browser-control frame evaluation timeouts; the subsequent fresh-document route checks succeeded. This is recorded rather than treated as a clean console assertion for the harness.
- Dependency audit after the development-server override: 0 high and 43 moderate findings in the full dependency tree. This is not a security audit or a zero-vulnerability claim.
- Existing journal articles and Storybook manager controls remain English; our documentation, changelog and component examples support English, German and Spanish. Changelog additions are Unreleased. No npm release or Pages deployment was performed.
