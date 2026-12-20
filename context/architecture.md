# Architecture Context

- Next.js App Router and strict TypeScript serve a statically prerendered homepage and the separate Privacy and Terms routes.
- The route renders content server-side and uses native section anchors and external links.
- Next.js Image serves local illustrations, the wordmark and two optimized WebP book covers.
  The book preview component adds pointer, touch and keyboard handling to normal resource links.
  Native popovers overlay the page without changing the reading layout.
  The three phones use inline SVG and CSS animations.
- Google Drive distributes the APK. Separate Google Forms collect student feedback, host requests, and expert reviews. The homepage summarizes the pilot alongside its request form. Canva hosts the pilot primer.
- The site has no database, sign-in, or form submission endpoint.

The Unity project owns gameplay and its source artwork.
This repository maintains the public-facing copy, navigation, and browser-ready assets.
The GitHub integration builds a preview from `staging` and production from `main` in the existing Vercel project.
See [the spec](landing-page-spec.md) for the visitor journeys and [the research](landing-research.md) for integration details.
