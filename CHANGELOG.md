# Changelog

This records website and source changes. The Angular packages have not been published to npm.
Localized versions are available at `/changelog/en/`, `/changelog/de/` and `/changelog/es/` and in Storybook's Documentation / Guide / Changelog story. Translations share `docs/content.ts`.

## Unreleased

- Rebuilt Studio as a searchable Angular component reference, with interactive variants, API tables, copyable Angular examples and accessibility notes in English, German and Spanish.
- Added a dedicated playground for streaming, cancellation, errors, retries, denied permissions and human approval.
- Added persistent light, dark and system themes, localized documentation URLs and static metadata for the new reference pages.
- Shared neutral color tokens across Studio and Storybook. Moved the interactive composer and its Angular template higher in the overview.
- Gave voice listening and processing distinct state-bound motion, and image generation an animated render study. Both remain legible without motion; the Studio demo waits long enough to show each state and still uses local sample data.

## Website update — 2026-11-28

### Added
- Real Angular demos inside the landing page and documentation, with a direct demo CTA and supplementary Storybook links.
- Landing pages and demo scenarios in English, German and Spanish, with reciprocal language links and public canonicals.
- Build checks for embedded rendered content and accidental localhost links before Pages publication.
- The header and footer use the requested route language in prerendered HTML, before browser hydration.
- Storybook 10.6.9 with real Angular stories for both libraries, including failure, cancellation, permission and approval states.
- English, German and Spanish documentation hubs and changelogs, with language-preserving Storybook links.
- A `locale` input on all AI UI components, covering visible text, status announcements and accessible names. The default remains English; explicit text inputs override defaults.
- CI verification of localized routes and the combined Studio + Storybook Pages artifact.

## 0.1.0 source baseline - 2026-11-28

- Foundations package: semantic tokens, native button directive and badge.
- AI UI package: chat, composer, activity, tool approval, voice, image and sources.
- Synthetic demos, behavior tests and a separate tarball consumer.
- Static Studio, component guides and three engineering articles.

## Maintaining this record

Add changes under Unreleased in this file and all three translations in `docs/content.ts`. Document new inputs and breaking behavior beside the relevant story. Move entries to a dated version only when an actual approved release occurs. CI checks builds and routes; a maintainer still reviews translation meaning and release notes.
