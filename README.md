# Chainy landing site

The [Chainy homepage](https://itschainy.vercel.app/) connects two books with an offline Android adventure for ages 12–17.
Hover over a book title or the book in the library illustration to preview the cover.
On a touchscreen, tap either one to see the cover and its resource link.
Students can download the Android build, play the Web3 world, and submit feedback.
Educators and subject professionals can review questions for Web3, Blockchain, or AI.
Schools and community groups can request a guided playtest.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verify

```sh
npm run lint
npm run build
```

With a local server running, check the visitor paths and both cover assets.

```sh
node scripts/homepage-journeys-smoke.mjs http://localhost:3000/
```

## Release

Push changes to `staging` first and verify the Vercel preview before promoting the tested revision to `main`.
See the [preview and release guide](docs/book-previews-and-release.md) for source artwork, interaction checks and production verification.

## Project docs

- [Landing-page spec](context/landing-page-spec.md)
- [Project overview](context/project-overview.md)
- [Research and verified links](context/landing-research.md)
- [Homepage copy review](context/homepage-copy-review.md)
- [Progress tracker](context/progress-tracker.md)
- [Issue tracker conventions](docs/agents/issue-tracker.md)
