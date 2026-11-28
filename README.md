# Menz UI

Independent Angular Design Systems and AI UI components by Hugo Martin. Original public code, not an employer library or a provider SDK.

## Packages

| Package | Public surface | Status |
|---|---|---|
| `@hugomenz/foundations` | Native button directive, badge, semantic CSS tokens | Built and testable |
| `@hugomenz/ai-ui` | Chat message, composer, activity, tool approval, voice, image result, sources and state contracts | Built and testable |
| Studio | Interactive documentation, seven component guides, three journal articles | Built and testable |
| Demo providers | Deterministic synthetic responses; no microphone, model, credentials or external writes | Mocked adapter |

The packages are not published to npm. Build and install their tarballs from this repository. No compatibility claim is made for other Angular major versions. See `package-lock.json` for the verified toolchain.

## Run and verify

Node 22.12+ (Node 22 line):

```sh
npm ci
npm run build
npm test
npm run pack:packages
npm start
```

The studio imports the built package APIs. Build packages before starting development. Install both generated `.tgz` files together in an Angular 21.2 application. Import `@hugomenz/foundations/tokens.css` once in the app's global stylesheet. Public API references and examples live in the studio's `/getting-started/` and `/components/` routes.

## Application responsibility

These are presentation components. Applications own authentication, server authorization, API credentials, transport cancellation, run identifiers, idempotency and audit persistence. A tool-approval output is a requested decision, not authorization to execute a real action. Voice components never acquire a microphone. Text is escaped; Markdown/HTML is not interpreted. Explicit HTTP(S) citations are linked but not independently verified.

## Journal authoring

Add an article in `projects/studio/src/app/articles.ts` with a unique slug, publishedAt date (YYYY-MM-DD), title, category, summary and substantive sections. Use plain text and optional code. Routes are derived from the entries; update the route list in `scripts/verify-site.mjs` so its HTML is checked and included in the sitemap. Run the build and inspect desktop/mobile article output before opening a PR. Current articles describe this implementation, not proprietary employer work.

## Deployment

CI builds packages, runs behavior tests and verifies static HTML. The manual Pages workflow builds with `/menz-design-system/` as the base URL. It requires approved production publication; it does not run automatically on feature-branch pushes. No npm publishing workflow is configured.

## License

MIT. No third-party employer assets or private context are included. Demo art is original local SVG. Typography uses system fonts, with no remote font request.
