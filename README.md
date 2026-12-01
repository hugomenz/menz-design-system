# Menz UI

Independent Angular Design Systems and AI UI components by Hugo Martin. Original public code, not an employer library or a provider SDK.

**Try the website:** [English](https://hugomenz.github.io/menz-design-system/), [Deutsch](https://hugomenz.github.io/menz-design-system/de/), [Español](https://hugomenz.github.io/menz-design-system/es/). Chat, approval, voice and image demos render directly in the landing page and documentation; no Storybook navigation or account is needed. Data and provider responses are simulated.

**Related Angular POC:** [Elemental Motion](https://hugomenz.github.io/menz-elemental-motion/) explores seven motion styles for surfaces, buttons and loaders. It is **Built and testable** in a separate repository; demo actions are simulated.

## Packages

| Package | Public surface | Status |
|---|---|---|
| `@hugomenz/foundations` | Native button directive, badge, semantic CSS tokens | Built and testable |
| `@hugomenz/ai-ui` | Chat message, composer, activity, tool approval, voice, image result, sources and state contracts | Built and testable |
| Studio + Storybook | Documentation and changelogs in EN/DE/ES, component states, controls, API examples and three English journal articles | Built and testable |
| Demo providers | Deterministic synthetic responses; no microphone, model, credentials or external writes | Mocked adapter |

The packages are not published to npm. Build and install their tarballs from this repository. No compatibility claim is made for other Angular major versions. See `package-lock.json` for the verified toolchain.

## Run and verify

Node 22.12+ (Node 22 line):

```sh
npm ci
npm run build
npm run build:docs
npm test
npm run typecheck:stories
npx playwright install chromium
npm run test:storybook
npm run pack:packages
npm start
```

The studio imports the built package APIs. Build packages before starting development. Install both generated `.tgz` files together in an Angular 21.2 application. Import `@hugomenz/foundations/tokens.css` once in the app's global stylesheet. Public API references and examples live in the studio's `/getting-started/` and `/components/` routes.

## Documentation and Storybook

Start with the landing page (`/`, `/de/`, `/es/`) or `/docs/en/`, `/docs/de/`, `/docs/es/`. Each includes the same real, interactive Angular demo with localized conversation, approval, voice and image scenarios. The primary CTA stays inside the page. The language switch preserves the current section, and supplementary links into `/storybook/` retain the language through `globals=locale:de` (or `en` / `es`). All seven AI UI components accept `locale`; translated labels include status announcements and accessible names. Explicit text inputs override translated defaults. Existing English defaults and typed events are preserved.

`npm run storybook` starts the Angular explorer on port 6006. It consumes the built packages, not copied component implementations. Stories cover error, retry, cancellation, denied permission and approval states. Controls edit public inputs; Actions expose emitted intent. The composer Ready story includes an interaction check. Storybook's own editor controls remain English; project documentation, changelog and component examples support three languages. The existing journal remains explicitly English.

Add stories under `stories/`, documentation translations in `docs/content.ts`, and release notes in both that file and `CHANGELOG.md`. Keep all three translations consistent. Record changes under Unreleased until a real approved release exists. `npm run build:docs` creates a single artifact in `dist/studio/browser`, with Storybook at its `storybook/` subdirectory. No Storybook code is loaded by the landing page itself.

## Application responsibility

These are presentation components. Applications own authentication, server authorization, API credentials, transport cancellation, run identifiers, idempotency and audit persistence. A tool-approval output is a requested decision, not authorization to execute a real action. Voice components never acquire a microphone. Text is escaped; Markdown/HTML is not interpreted. Explicit HTTP(S) citations are linked but not independently verified.

## Journal authoring

Add an article in `projects/studio/src/app/articles.ts` with a unique slug, publishedAt date (YYYY-MM-DD), title, category, summary and substantive sections. Use plain text and optional code. Routes are derived from the entries; update the route list in `scripts/verify-site.mjs` so its HTML is checked and included in the sitemap. Run the build and inspect desktop/mobile article output before opening a PR. Current articles describe this implementation, not proprietary employer work.

## Deployment

CI builds both libraries, Studio and Storybook, checks story types, runs behavior tests, validates localized metadata and verifies an independent tarball consumer. Chromium renders every story, executes its play function where present and fails on accessibility-addon violations. These automated checks cover the tested states of the stories.

The Pages workflow repeats these gates and publishes the combined build at `/menz-design-system/` after merge to `main` or manual dispatch on `main`. The repository owner authorized initial Pages setup and publication on 2026-11-28. Keep protections intact and review future production changes before merge. No npm publishing workflow is configured.

### Pull request previews

Add **`deploy-preview`** to a PR targeting `main` to run CI. A successful build publishes Studio and Storybook to a public Workers address for that PR, such as `menz-design-system-preview-pr-123.<account>.workers.dev/menz-design-system/`, and posts the URL and commit in one PR comment. Each push cancels any previous build still running. Once the new build passes, it refreshes the same URL and comment. Remove the label or close the PR to delete its Worker and update the comment. PRs without the label skip the build.

A maintainer applies the label. Fork builds follow GitHub's normal workflow approval settings. The build uses a read-only token. The publishing workflow runs from `main`, checks the current PR, and serves the build as static files. Preview responses include a `noindex` header.

#### One-time setup

1. Enable a `workers.dev` subdomain in the Cloudflare account used for previews. A separate Worker is created only for each active preview.
2. In GitHub **Settings → Environments**, use `pr-preview` with the deployment branch rule set to **only `main`**. Add environment variable `CLOUDFLARE_ACCOUNT_ID` and environment secret `CLOUDFLARE_API_TOKEN`. Scope the token to the preview account with **Workers Scripts Edit**. Keep the token in this environment.
3. If the repository needs the label, create `deploy-preview` under **Issues → Labels**, or run `gh label create deploy-preview --color 1d76db`.
4. Once the workflows are on `main`, apply the label to a PR. Remove and re-add it on a PR that already carried the label before setup.

The development dependency override pins `webpack-dev-middleware` to 7.4.6, the patched 7.x version listed by GHSA-g84c-rxfj-3j2c. The deployed output is static and contains no development server. Do not expose a development server publicly.

## License

MIT. No third-party employer assets or private context are included. Demo art is original local SVG. Typography uses system fonts, with no remote font request.
