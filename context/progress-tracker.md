# Progress Tracker

## Current phase

The initial landing page is implemented and verified locally.
Public deployment is outside the current spec.

## Completed

- Built the one-page experience for the Android playtest and expert assessment review.
- Added a Chainy gameplay capture and the official branding, plus an original Explorer illustration and three world icons.
- Verified the shared APK folder and both Google Forms opened on December 3, 2026.
- Passed the production build and lint.
- Checked rendered widths of 320, 390, and 1440 pixels, including keyboard focus, section navigation, image loading, and absence of horizontal overflow.
- Saved the [landing-page spec](landing-page-spec.md), [research](landing-research.md), and project context in the repo.

## Decisions and open items

- The beta action takes visitors straight to download and feedback instructions. The student form collects post-play feedback.
- The existing forms and APK folder own participation and distribution.
- GitHub issue #1 contains the published spec. The engineering skills use GitHub Issues and the five default triage labels. See [the setup notes](../docs/agents/issue-tracker.md).

## Pilot outreach follow-up

- Implemented the reading-to-practice story, the hosted Web3 pilot path, the Cryptita Plays partner section, and the in-game thank-you with an illustrative animal avatar.
- Created and published the host intake from a separate copy of the expert form. Verified the host questions with an unauthenticated request.
- Created a view-only Canva primer and linked it from the host section.
- Canva showed the public link in its sharing panel. Independent navigation to the shortlink timed out during verification.
- Passed lint and the production build. Checked keyboard activation, the three participant paths, image loading, and layout overflow at 320, 390, 820, and 1440 pixels.
- Recorded the [follow-up spec](pilot-outreach-spec.md) and published it as [GitHub issue #2](https://github.com/owenlim225/Chainy-landing-site/issues/2).

## Layout and contrast follow-up

- Reviewed Chainy’s rendered layout and CTA colors against the Duolingo reference. See the [Impeccable critique](../.impeccable/critique/2026-12-03T03-31-58Z__app-page-tsx.md).
- The requested direction is one content or participation item per row at every width, with more visible host and validator controls.
- Published the approved [illustrated layout spec](illustrated-layout-spec.md) as [GitHub issue #3](https://github.com/owenlim225/Chainy-landing-site/issues/3).
- Implemented eight illustrated rows, added the supplied book covers and four new Giggle UI illustrations, and installed the [local Giggle UI skill](../.agents/skills/giggle-ui/SKILL.md).
- Made the header wordmark more distinct and matched the filled Android beta treatment across the header navigation and primary row actions.
- Verified the rendered homepage at 320, 390, 820, and 1440 pixels. The lowest measured fill, label, and focus contrast ratios were 5.93:1, 6.71:1, and 8.79:1 respectively.
- Confirmed keyboard navigation, image loading, CSS motion and reduced motion, and the rendered action URLs. Lint, the production build, and Impeccable’s detector passed.

## Reading section follow-up

- Centered the reading explanation above a new illustration of Chainy and Cryptita reading and linked both book titles to the requested Cryptita Plays learning URL.
- Removed the “From the page to play” heading.
- Lint and production build passed, and the updated desktop preview showed the heading, links, and illustration.
- The requested .com destination did not respond to an external verification attempt.
- Replaced the initial illustration with the user-approved version showing a smaller Chainy and Cryptita holding open books with recognizable covers.
- The approved illustration retains a soft glow around the figures.

## Header refinement

- Removed the dark wordmark background and changed the header links to understated navigation.

## Hero panorama follow-up

- Replaced the hero illustration with a full-width island panorama featuring Chainy and Cryptita, fading into the reading section.

- Added a subtle scroll-driven parallax effect to the panorama, with a still fallback for reduced motion and browsers without scroll-driven animations.

## SVG hero prototype

- Added a development-only comparison of three hero layouts using a hand-authored SVG island scene. The existing hero remains the default pending a design choice.

- Replaced the SVG experiment in the development preview with a more detailed vector-style raster panorama for comparison.

- Selected the immersive vector-style hero and placed its panorama behind the copy, with a fade into the reading section.

- Made the header sticky and adjusted section anchor offsets so headings remain visible.

## Beta illustration follow-up

- Replaced the portrait beta phone with an animated landscape SVG showing the island and download symbol.
- The animation respects the visitor’s reduced-motion setting.

## Book-to-phone animation

- Published the [animation spec](book-to-phone-spec.md) as [GitHub issue #4](https://github.com/owenlim225/Chainy-landing-site/issues/4).
- Replaced the practice illustration with a five-second SVG loop. The three cards fly in together before the book morphs into the landscape beta phone and back into an empty book.
- Verified the homepage at 1440 and 390 pixels. Checked both morph directions, the empty reset, the next card flight, and stable layout.
- Lint and the production build passed.
- Added the Chainy wordmark inside the shared phone screen and kept the yellow download badge at its corner.

## Host illustration follow-up

- Replaced the Host illustration with a wider, editable school SVG, including a looping tree and roof highlight with a reduced-motion fallback.
- Verified the production build and lint, and inspected the Host illustration in the desktop preview.

## Validator illustration follow-up

- Recreated the checklist as a reusable SVG with a six-second pencil-writing loop and a still completed checklist for reduced motion.
- Smoothed the pencil movement and mark drawing with synchronized easing.

## Thank-you section

- Applied the chosen thank-you direction to the page with simplified lineless animal artwork and reduced-motion support.
- Added store icons and varied the moving animals’ positions and rotations while keeping two characters still.
- Added a GSAP hover fade for the non-clickable store badges, with an instant transition for reduced motion.
- Added small decorative symbols around the animals, including still and moving details with reduced-motion support.

## Page scrolling

- Added GSAP easing for vertical wheel and trackpad scrolling, with native scrolling when reduced motion is enabled.
