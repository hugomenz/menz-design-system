# Changelog

This is source history, not an npm publication or production release record.
Localized versions are available at `/changelog/en/`, `/changelog/de/` and `/changelog/es/` and in Storybook's Documentation / Guide / Changelog story. Translations share `docs/content.ts`.

## Unreleased

### Added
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
