# Selected Chainy homepage

Compared the [homepage](../app/page.tsx) at `d9ea9a9` with the four development previews at `4bdbc37` on December 20, 2026.
The comparison prototypes remain in the local `codex/chainy-landing-prototype` worktree.
The recommendations below apply to one [statically rendered homepage](architecture.md).

## Earlier prototype selections

The [copy review](homepage-copy-review.md) updates the original choices of headline, story question and heading colors.

- **A’s leap with C’s headline.** Keep “Turn the page. Start playing.”, the sailboat and single link to `#beta` from C’s hero.
  The follow-up design uses [A’s jumping Chainy](../public/chainy/chainy-leap.png) with the sun and dashed orbit.
  Use A’s 165° gradient from `#e6f7ff` at 20% to `#b6ebff`, with the shoreline meeting B’s sand.
- **B story.** Place the readers left of “How do you go from reading to doing?” on wide screens and preserve both book links.
  The original park moved independently of the readers during scroll.
  The [library scene](../app/reading-scene.tsx) anchors both characters to a rug and keeps their shadows in the same coordinate system.
  Follow B’s layout for the centered “Meet Chainy” introduction, book-to-phone illustration and three numbered steps.
  Below 761 CSS pixels the steps stack before the illustration.
- **D worlds and participation.** Use D’s alternating rows for Web3, Blockchain and AI, followed by the shared Android beta, host and expert review sections.
  Preserve the existing destinations, feedback privacy notice and review scope of 50 questions in one subject.
  The selected version omits D’s chapter navigation and keeps the full width available to the story.

## Motion

D’s entrance moves each phone as a whole for 720 ms while the illustration inside stays still.
The first combined preview waited until 20% of each article entered the viewport to animate the screen.
The [current phone activities](../app/world-activities.tsx) use inline SVG with [CSS loops](../app/worlds-section.css) that start independently of JavaScript and scroll position.
Keep the text and phone frames stationary while the assets drop, records link and labels travel to parcels.

Keep the preview’s pause control independent of its variant controls.
[WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) requires a way to pause, stop or hide nonessential motion that starts automatically alongside other content and lasts over five seconds.
Pause CSS loops and the [book animation’s SVG clock](https://developer.mozilla.org/en-US/docs/Web/API/SVGSVGElement/pauseAnimations) together.
Show still compositions and use native jumps with [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

## Two closing scenes and one footer

Give the thank-you and final invitation separate [level-two headings](https://www.w3.org/WAI/tutorials/page-structure/headings/) inside the main content, followed by one [site footer](https://www.w3.org/WAI/tutorials/page-structure/regions/).
Keep the conditional avatar acknowledgment in [the existing thank-you](../app/page.tsx) and frame its title with the five animals.
The [small-screen layout](../app/site-footer.css) places two animals above the copy and three below to preserve the frame at [320 CSS pixels](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

Place the [final invitation and beta link](../app/footer-island.tsx) in normal flow above seated Chainy and Cryptita, with waves behind the island.
Use [spacing inside the shared sky](../app/site-footer.css) in place of the old 42-pixel mobile margin.
The island now sits inside `main`, with the last wave ending in the same color as the footer.

Finish the transition to pale blue before any links or icons.
The [footer colors](../app/site-footer.css) give these calculated flat-color ratios against [WCAG text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) thresholds.

| Element | Ocean `#12a6cb` | Pale blue `#e6f7ff` | Minimum |
| --- | --- | --- | --- |
| Ordinary text `#163654` | 4.35 | 11.31 | 4.5 |
| Social icons `#245b92` | 2.46 | 6.40 | 3 |

Check the rendered transition, keyboard focus, heading clearance and animal spacing at phone and desktop widths, including enlarged text.

## Destination check

The former footer destination at `www.cryptitaplays.org` failed DNS resolution during the December 20, 2026 check.
The [Cryptita Plays homepage](https://cryptitaplays.com/) identifies the organization and contains the [learning section](https://cryptitaplays.com/#learning) linked from the book title.
The footer now uses this same homepage.
Read-only requests to the [APK folder](https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing), [encyclopedia](https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf), [student form](https://forms.gle/sfaHHR5cVzp5dgtx9), [host form](https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform) and [review form](https://forms.gle/ZkNBuTKJkmGJHpCz5) returned HTTP 200.
No form was submitted or app installed.
