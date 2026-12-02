# Architecture Context

- Next.js App Router and strict TypeScript serve a statically prerendered homepage.
- The route renders content server-side and uses native section anchors and external links.
- Next.js Image serves the illustrations, wordmark, and gameplay preview from local assets.
- Google Drive distributes the APK. Google Forms collects playtest feedback and expert reviews.
- The site has no database, sign-in, or form submission endpoint.

The Unity project owns gameplay and its source artwork.
This repository owns the public-facing copy, navigation, and browser-ready assets.
See [the spec](landing-page-spec.md) for the visitor journeys and [the research](landing-research.md) for integration details.
