# Progress Tracker

## Current phase

The landing page is implemented with an Android beta path, illustrated activities and original book cover previews.
The [release workflow](../docs/book-previews-and-release.md) uses GitHub staging before main and the existing Vercel production project.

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
- Rebuilt the reading illustration as a transparent SVG with a gentle six-second sway for each figure. Reduced motion shows the resting pose.

## Footer prototype

- Added three development-only footer compositions for review, using the supplied Kamiyon Studio logo and existing Chainy and Cryptita artwork.
- The existing partner section and footer remain the default until a direction is selected.

## Thank-you prototype

- Added three development-only thank-you layouts with generated animal artwork and the existing description, pending a design choice.
- Refined the prototype with five full-body animals, selective motion, a Chainy tagline, and store buttons that show “Soon!” on interaction.
- Applied the chosen thank-you direction to the page with simplified lineless animal artwork and reduced-motion support.
- Added store icons and varied the moving animals’ positions and rotations while keeping two characters still.
- Added a GSAP hover fade for the non-clickable store badges, with an instant transition for reduced motion.
- Added small decorative symbols around the animals, including still and moving details with reduced-motion support.

## Reading symbols prototype

- Restored the original still reading illustration and prepared three development-only floating symbol arrangements for review.

- Revised the footer prototype with a newly generated island scene, the Chainy wordmark above the characters, partner-colored logo backgrounds, and an ocean footer with an accessible up-arrow link and rights notice.

- Added a park backdrop behind the still readers in the reading scene.

- Simplified the reading scene to a grassy sitting foreground and enlarged the floating symbols.

- Updated the footer prototype with a simpler seated island illustration, gentle water and partner motion, floating clouds and stars, and a matching ocean footer. Reduced motion keeps these elements still.

## World imagery prototype

- Prepared three development-only world layouts using enhanced versions of supplied minigame references. Selection and production implementation are pending.


- Refined the footer prototype with a new forward-facing illustration based on the Chainy sprite sheet, larger floating wordmark, and the supplied partner icons.

- Updated the footer character illustration using the supplied official Chainy and Cryptita character sheets as references.

- Restyled the footer island illustration in the rounded Giggle UI direction while retaining the characters and seated composition.

- Replaced the floating footer partner icons with learning symbols and enlarged the Chainy wordmark.

- Replaced footer emoji with generated Giggle UI book, bulb, star, and gem symbols.

## Page scrolling

- Added GSAP easing for vertical wheel and trackpad scrolling, with native scrolling when reduced motion is enabled.
- Added a 700 ms GSAP cubic ease-in for button-styled links to homepage sections.
  These links keep their native jump when reduced motion is enabled or JavaScript is unavailable.
- Passed lint and the production build.
  Verified all five buttons in Edge and checked the rendered desktop and mobile layouts, focus, sticky-header offset, browser history, wheel interruption, and the keyboard skip link.

## Footer links and policy drafts

- Added sitemap links, partner websites, verified social destinations, and the public contact listed on the Chainy forms.
- Drafted Privacy and Terms pages for the website, Android beta, and three participation forms.
- Review the drafts before publication, especially retention, hosting data practices, and who can access form responses.
- Made the links area more compact with icon-led navigation and icon-only social links.
- Removed the About description and university credit from the footer.
- Promoted the illustrated island and compact link area to the production homepage.

## Thank-you SVG warning

- Corrected the leaf icon's JSX stroke properties. Verified that React renders it without warnings and that the production homepage contains the same SVG markup.
- Lint and the production build passed.

- Revised the world prototype with landscape phone frames, a shared illustrative HUD, and flatter Giggle UI-inspired minigame art. Design selection and visual verification remain pending.

## Asset cleanup

- Removed 26 unreferenced public assets, including starter icons and superseded illustrations.
- Verified production and development asset references, checked representative URLs on the development server, and passed lint and the production build.

## Landing page review follow-up

- Published the [implementation spec](landing-page-review-spec.md) as [GitHub issue #5](https://github.com/owenlim225/Chainy-landing-site/issues/5) with the `ready-for-agent` label.
- The four phases cover beta and link fixes, motion and policy readiness, gameplay and page rhythm, and production optimization and polish.
- Finalizing the Privacy and Terms drafts depends on project-owner confirmation of the outstanding policy facts.

## Hero and header navigation follow-up

- Regenerated the island panorama and fitted the hero to the opening desktop viewport.
- Added a transparent sticky header that gains a translucent white background on scroll, section links, participation buttons, and a responsive menu.
- Verified the desktop hero and scrolled header, and checked the mobile menu and Escape behavior in the local browser.

## Primer alignment follow-up

- Published the [primer alignment spec](primer-alignment-spec.md) as [GitHub issue #8](https://github.com/owenlim225/Chainy-landing-site/issues/8).
- Recorded the Canva primer as the main reference for homepage positioning and the owner-confirmed learning link for Code Like a Cook.
- Reviewed all ten Canva slides and updated the spec with the reading-to-practice purpose, the Web3 pilot learning question, and the Blockchain and AI development status.

## Closing section and footer refinement

- Moved the closing invitation into the illustrated island and removed the floating wordmark.
- Expanded footer spacing and simplified navigation links while retaining social icons.

## Closing section responsive fix

- Removed the white gap above the island and restored the mobile animal and symbol layout.
- Blended the island sky into the thank-you section background.

- Implemented the four phases on the integration branch in [PR #7](https://github.com/owenlim225/Chainy-landing-site/pull/7).
- Verified the public Drive folder, all three forms, and the fallback book and partner destinations with read-only requests.
  The Canva viewer timed out, so the host section includes the pilot summary and a direct form link.
- In a cold-cache production Edge check at 390 × 844 CSS px, initial transfer dropped from about 2.73 MB to 544 KB.
  The thank-you and footer sprites loaded during scrolling.
- Preserved the 700 ms section transitions and the existing wheel behavior.
  Browser wheel interruption passed in Edge, and physical trackpad testing remains unverified.
- The Privacy and Terms routes use verified form disclosures and retain draft status while the outstanding policy facts are confirmed.
- Final production checks passed at 320, 390, 820, and 1440 CSS px.
  Verified 200% text at 320 and 390 px, keyboard focus and history, native navigation without JavaScript or with reduced motion, and touch targets.
  Lint, the production build, the homepage smoke check, and the Impeccable detector passed.

## Worlds production selection

- Promoted the alternating-row world previews to the production homepage.

## Footer and button refinement

- Implemented the [footer and button spec](footer-button-refinement-spec.md) with unboxed inline social links, a floating back-to-top arrow, and hard shadows on primary buttons.
- Checked inline icons at phone and desktop widths and verified that keyboard activation returns focus to the top.

## Hero messaging and responsive spacing

- Updated the hero to present Chainy as a way to keep learning after the books through lessons, minigames, and instant feedback.
- Clarified offline play after installation, online downloads and updates, and QR collection of in-game results at hosted playtests.
- Removed the mobile spacing override that placed the hero headline inside the sticky header area.
- Verified the rendered hero in Edge from 320 to 1440 pixels, including the spacing breakpoints, and confirmed keyboard activation of the beta link.
- Lint, the production build, and the homepage smoke check passed.

## Host section color

- Switched the host invitation background from warm cream to soft blue so the school’s cream walls stand out.

## Reading-to-practice story and host color

- Replaced the recovery phrase scenario with an explanation of how Chainy builds on the books through guided lessons, minigames, challenges, and quizzes with feedback.
- Changed the host invitation background to dusty pink so both the blue roof and cream walls stand out.
- Inspected both sections at 390 and 1440 pixels and verified the homepage smoke check.

## Problem and solution story

- Published the [two-section story spec](problem-solution-story-spec.md) as [GitHub issue #10](https://github.com/owenlim225/Chainy-landing-site/issues/10) with the `ready-for-agent` label.
- The spec covers the learning gap after the books, the introduction to Chainy, both existing animations, and the Web3 gameplay capture.
- Implemented “What comes after the books?” with the reading characters and floating symbols, followed by “Meet Chainy” with the restored book-to-phone animation.
- Moved the real gameplay capture into the Web3 world row.
- Verified both sections at phone and desktop widths, keyboard navigation to Story and Worlds, the pause control, and reduced motion.
- Lint, the production build, and the homepage smoke check passed.

## Concise homepage copy

- Shortened the hero, story, and participation descriptions and kept the Android beta as the hero’s only action.
- Removed the schools and community groups link from the hero and moved the pause control beside the reading illustration.
- Verified the hero and pause control at 390 and 1440 pixels. Lint, the production build, and the homepage smoke check passed.
- Restored the link from “Code Like a Cook” to the Cryptita Plays learning page.
- Refined the homepage descriptions for clearer wording and instructions while keeping the existing layout and approximate copy length.

## Full-game introduction and world illustrations

- Removed beta and installation details from “Meet Chainy” so it introduces the full game.
- Restored the illustrated Web3 phone and used the same format for all three worlds without status labels or beta actions.

## Beta instructions and automatic motion

- Simplified the Android beta steps and kept the student feedback link.
- Removed the pause control and increased decorative movement. Animations play once on entry to view and respect reduced motion.
- Verified the motion and feedback link on phone and desktop. Lint, the production build, and the homepage smoke check passed.

## Participation copy

- Made the copy next to the homepage buttons more action-oriented and removed the host form’s field checklist from the landing page.
- Raised the sticky header above the footer and preview controls and kept the focused skip link visible within it.

## Footer character reference update

- Regenerated the seated Cryptita character from the supplied character sheet and put the revised transparent island illustration in the homepage footer.

- Matched the closing heading’s Chainy lettering to the logo’s orange and blue palette.

- Enlarged the four floating learning symbols in the closing island scene.
- Replaced the colored closing heading text with the official header wordmark.
- Enlarged the closing wordmark to align with the heading text and changed the heading to the site accent color.

## Participation and closing motion

- Set the school, checklist, five thank-you animals and five symbols, and closing island waves and floating decorations to loop continuously, including while offscreen.
- Kept the still poses for reduced motion.

## Selected island homepage

- Applied the [selected design](selected-landing-research.md) to the default local homepage.
  The four source previews remain in the separate `codex/chainy-landing-prototype` worktree at `4bdbc37`.
- Used C’s open island book on A’s blue sky, without a character on the book.
  Kept B’s reading scene and centered “Meet Chainy” introduction.
- Adopted D’s alternating phones, beta steps, hosting invitation and expert review without its chapter list.
  Each phone animates a different activity and shows the original illustration under reduced motion.
- Separated the five-animal thank-you scene from the final invitation.
  The beta action above the seated characters leads to the install steps, and the shore continues into the footer.
  Updated the Cryptita Plays link after confirming the existing learning site and checking the old domain.
- Verified the hero, story, demo, Android, host, review and closing sections in Edge at phone, tablet and desktop widths.
  Tested keyboard navigation, pause and resume, reduced motion, and the Android link with JavaScript disabled.
  The existing build, feedback, host, review and book destinations responded to read-only requests.
  Lint, the production build and the homepage smoke check passed.
  The production page passed keyboard and motion checks and had no horizontal overflow across 15 viewport sizes from 320 to 1920 pixels wide.
  The navigation also fit at 200% text size in five sampled layouts.
  No forms were submitted and no deployment was made.

## Jumping Chainy, library and phone animations

- Paired A’s jumping character, sun and orbit with “Turn the page. Start playing.” on the default local homepage.
  The four comparison previews remain separate.
- Removed decorative icons from labeled actions and added a solid shadow that compresses on press.
  The pause and back-to-top controls retain their standalone icons.
- Seated the original readers on a library rug with contact shadows and removed the grass from “Meet Chainy”.
  The book stays visible when the browser lacks IntersectionObserver.
- Replaced the three cropped images with inline SVG activities inside stationary phone frames.
  Assets drop into bins, records connect in sequence and a pointer moves labels onto parcels.
- Verified changing pixels inside all three screens, unchanged frame positions, pause, resume and reduced motion in Edge.
  The activities also ran without IntersectionObserver.
  Checked button press feedback, keyboard navigation, beta links and 15 viewport sizes from 320 to 1920 pixels.
  Lint, the production build and the homepage smoke check passed locally.

## Homepage copy and heading review

- Compared four headline options and used “Read it. Now play it.” on the local homepage.
  The [copy review](homepage-copy-review.md) records the alternatives and the reasoning for each section.
- Introduced both books before asking which details a student would share from a digital wallet.
  Carried that question through the illustrated lesson, minigame and review quiz.
- Matched each world description to its animation, explained the APK and clarified the student, host and expert actions.
  Enlarged the main headings and used indigo emphasis and darker colors from each world’s artwork.
- Lint, the production build, homepage checks and keyboard navigation passed.
  Checked 15 viewport sizes from 320 to 1920 pixels and five layouts at 200% text size.
  Both book destinations, the APK folder and three forms responded to read-only requests.
  No forms were submitted and no deployment was made.

## Book covers and release workflow

- Added the original *Code Like a Cook* and *Web3 Young Learners Encyclopedia* covers from Cryptita Plays.
  Both the linked text and matching illustrated books open a preview.
  Documented artwork credits, local files, the two resource destinations and the staging-to-production sequence.
- Verified all four triggers on desktop and tablet with a mouse and on touch layouts in portrait and landscape.
  Tested keyboard focus, Escape, pointer movement into the preview, touch dismissal, reduced motion and the links without JavaScript.
  Checked viewport widths from 320 to 1440 pixels.
- Extended the homepage smoke check to validate the cover mappings and image responses.
  Local lint, production build, smoke checks and browser tests passed before release.
  See [GitHub commits](https://github.com/owenlim225/Chainy-landing-site/commits/main/) for the promoted revisions and their deployment checks.
