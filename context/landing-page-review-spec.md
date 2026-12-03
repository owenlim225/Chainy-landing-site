# Improve the Chainy beta landing page

Tracker: [GitHub issue #5](https://github.com/owenlim225/Chainy-landing-site/issues/5).

## Problem Statement

Chainy introduces an offline Android learning game for ages 12–17, and the primary beta action is easy to spot.
After following it, a first-time player has to interpret “Download the APK,” find the right file in Google Drive, install it, and remember where to return with feedback.
The reason to play is also hard to discover in normal reading order because the first concrete Web3 choice and real gameplay sit below a long introduction.

The production page has several misleading or frustrating details.
Download-style store badges show coming-soon information only on hover.
The Reading link lands underneath the sticky header.
The book-to-phone morph loops even when reduced motion is enabled, and other decorative loops lack an on-page pause.
Some partner and pilot resources could not be verified during the audit, and the linked Privacy and Terms pages are still drafts.
Large decorative assets and overlapping production and prototype styles complicate mobile delivery and review.

## Solution

Keep Chainy's Giggle UI identity, Explorer and Cryptita artwork, and the approved full-size island with its compact footer.
Make the game understandable sooner through a concrete wallet-safety example and a real Web3 screenshot.
Give students a clear route from the Android build to playing and returning feedback.
Give hosts and validators enough context to decide before they open their existing forms.
Make availability, motion, destinations, and privacy information clear on mouse, keyboard, and touch.
Use the production homepage as the primary acceptance surface.

## User Stories

1. As a first-time visitor, I want to recognize Chainy's island and characters so that I can tell what kind of game I am exploring.
2. As a learner, I want one prominent Android beta action so that I can skip straight to playing.
3. As a phone visitor, I want the hero copy, action, and characters to appear in a compact sequence so that I can see the promise and the game without an extended scroll.
4. As a first-time Web3 learner, I want a simple example of a wallet-safety decision so that I know what I will practice.
5. As a learner, I want unfamiliar terms explained where they first appear so that I can understand the example without looking them up.
6. As a prospective player, I want to see actual gameplay early so that I can distinguish game footage from illustrations.
7. As a reader, I want the Cryptita Plays books connected to the example so that I can see how reading leads into practice.
8. As a reader, I want book links that name their actual destination so that I can find the right resource or shared library.
9. As a player, I want Web3 marked as playable and Blockchain and AI marked as previews so that I know what I can try in the beta.
10. As a mobile reader, I want each world to keep its own compact row so that I can scan the differences easily.
11. As an Android player, I want the download button to say that it opens Google Drive so that the folder is an expected next step.
12. As a new tester, I want a short download, install, and play sequence so that I know what to do with the Android build.
13. As a cautious player, I want only confirmed compatibility and release details so that I can make a decision based on current information.
14. As a player who cannot open or install the build, I want an install-help contact beside the download so that I know where to ask.
15. As a returning tester, I want an “Already played?” path that leads directly to feedback so that I can report my experience without retracing the install steps.
16. As a student, I want to see that feedback is welcome in English or Tagalog so that I can choose the language I am comfortable using.
17. As a student opening feedback, I want to know that Google Forms collects my email and where to read the privacy notice so that I can decide before sharing information.
18. As a visitor looking for Chainy in a store, I want plainly visible availability so that I can find the Android beta without mistaking a graphic for a download.
19. As a school or community organizer, I want to find the host route from the first screen so that I can get to the pilot details quickly.
20. As an organizer, I want to see what the host form asks for and what happens after I submit a request so that I can prepare.
21. As an organizer, I want a short on-page pilot summary so that I can evaluate the invitation even when the deck is unavailable.
22. As an educator, I want a header link that explains what validators do so that I can find the right route without already knowing the role name.
23. As a validator, I want the one-subject, 50-question commitment and an example criterion so that I can judge whether I have the expertise and time.
24. As an expert, I want the existing review form to remain directly reachable so that I can start when ready.
25. As a contributor, I want the animal-avatar thank-you to describe possible invitations accurately so that I understand what participation may lead to.
26. As a footer visitor, I want the island scene and compact icon-led links to remain recognizable so that the page ends with Chainy's identity.
27. As a touch visitor, I want comfortable social and back-to-top hit areas so that I can tap the intended target.
28. As a keyboard visitor, I want visible focus, a working skip link, and a sensible tab order so that I can reach the content and all actions.
29. As a visitor following a section link, I want the target visible below the sticky header so that I know where I landed.
30. As a visitor using links and browser history, I want button jumps, direct URL fragments, Back, Forward, and manual scroll interruption to behave predictably so that I can navigate in the way I expect.
31. As a visitor who requests reduced motion, I want meaningful still frames and native navigation so that I can use the page without animated movement.
32. As a visitor who finds repeating movement distracting, I want an accessible pause control so that I can keep reading without changing my device settings.
33. As a visitor opening third-party content, I want verified partner, book, and pilot destinations or a clear fallback so that a stale link does not strand me.
34. As a participant or guardian, I want the Privacy and Terms pages to accurately cover the website, Android beta, and participation forms so that I understand the project and its actual practices.
35. As a participant with a question about my information, I want a verified project contact and a clear way to make a request so that I can follow up.
36. As a visitor on a slower connection, I want the page to prioritize opening content and use smaller decorative assets so that I can read and act while later sections load.
37. As a maintainer, I want the production experience and each audience path checked through the rendered site so that a development preview cannot hide a regression.

## Implementation Decisions

### Phase 1 — Beta, navigation, and destination fixes

- Keep a single dominant “Join the Android beta” action in the hero, leading to the beta section.
  Place “Open Android build in Google Drive” alongside a concise three-step sequence for getting and installing the build, playing Web3, and sending feedback.
  Keep the shared folder as the stable distribution entry point.
  There is no registration step implied by “Join.”
- Give returning testers an “Already played? Send feedback” path to the existing form.
  Keep the English or Tagalog wording and add verified email-collection and privacy context next to that action.
  Use the existing verified Chainy contact for installation help.
  Describe the current build and include version, size, or Android requirements when the team can source and maintain those details.
  Use generic build wording when changeable facts cannot be verified.
- Remove the download-style App Store and Google Play artwork, its hover-only “Soon!” behavior, and the duplicate thank-you slogan.
  If store status is displayed, present plain and persistent text based on confirmed availability.
  Keep the avatar artwork and qualified invitation.
- Fix the Reading link using a consistent sticky-header offset and a visible, stable target, while preserving existing fragments or providing compatibility for shared links.
  Check the skip link, footer links, deep links, and back-to-top arrow.
  Preserve the already specified 700 ms ease-in for button-styled section links under normal motion, including focus handoff, hash/history, and gesture interruption.
  Use native anchor behavior without JavaScript or with reduced motion enabled.
- Verify both partner website links, the book links, the Canva viewer, and any social destinations the audit could not independently establish, using public or signed-out access where possible.
  Prefer individual verified book URLs.
  When only a shared learning page is verified, use a single explicitly labeled library link.
  Where a requested domain remains unavailable, use a verified official destination when available, or keep the resource named without publishing an unverified link.
  Keep the compact About and Connect groups and the verified social links for both organizations.
- Give hosts a short pilot summary on the page, with the organizer and event details they should prepare and a clear statement that a request starts coordination.
  Keep the host form directly accessible and include the pilot deck only through a verified view-only destination.

### Phase 2 — Motion and policy readiness

- Keep the book-to-phone sequence and the familiar transition artwork.
  Change playback to a single sequence of at most five seconds or to intentional user-triggered play.
  Use a representative still frame under reduced motion.
  This updates the earlier decision in #4 to omit a reduced-motion variant and run the sequence indefinitely.
- Provide one visible, keyboard-accessible pause control for decorative motion that continues automatically beyond five seconds.
  Confirm it controls every retained long-running loop, including movement in externally loaded illustrations where applicable.
  Use still frames under the operating system's reduced-motion preference, including for the book morph, and preserve the footer island, clouds, and gentle ocean movement when motion is allowed.
- Keep the existing Privacy and Terms routes and their scope: the website, Android beta, student feedback, host requests, and expert review.
  Align page copy with verified form disclosures.
  Before finalizing the policies for broader recruitment, obtain project-owner confirmation of retention, access and recipients, applicable hosting practices, student participation procedures, responsible contact, and the effective or review date.
  Keep the notices marked as drafts with their current indexing treatment while those facts remain unresolved.
  Independent homepage work can land while policy facts are being confirmed.
  Flag any necessary changes to the live forms for their owner.
- Use accessible names for recognizable icons and visible text for ambiguous actions.
  Aim for 44 × 44 CSS px touch hit areas for the footer social controls and back-to-top arrow on coarse pointers, while keeping the icon artwork and desktop layout compact.
  Preserve visible focus, readable contrast, and a usable reading order.

### Phase 3 — Story, gameplay, and page rhythm

- Keep the existing wordmark, headline, panorama, local Nunito, light theme, palette, and Giggle UI artwork.
  Trim mobile sky and excess vertical gaps around the hero, secondary worlds, and closing.
  Preserve the approved closing island scale and compact link area.
- Lead the Reading story with a concrete fictional wallet-safety choice and explain any key terminology.
  Connect the example to the pictured books and to Chainy practice.
  Use the real Web3 gameplay capture at the earliest gameplay explanation, then keep the Web3 row clearly marked playable with a path to the beta.
  Give Blockchain and AI their own shorter preview rows and avoid implying they are playable in the student beta.
- Use “Review questions” for the current header's validator link and retain its direct jump.
  If the separate Hero and Header Navigation spec ships, follow its approved control labels and keep this pass focused on plain-language discovery and the validator section.
  Explain the role in plain language, preserve the one-subject and 50-question commitment, and show one example of what reviewers assess, such as whether a question has one clear best answer.
  Include a review-time estimate only after a representative timing check.
  Keep the organizer route visually secondary to the learner action.
- Keep the footer's Explore, About, Privacy & Terms, and Connect groups, rights notice, social icons, and arrow.
  Keep the approved copy removals.
  Keep the Android beta action in the illustrated closing.

### Phase 4 — Production delivery and polish

- Optimize the three decorative sprite sheets with smaller responsive assets and web-efficient formats that preserve transparency and illustrated detail.
  Use WOFF2 for the existing local typeface and retain the optimized hero.
  Defer below-fold assets where practical and compare production transfer sizes and initial requests before and after under the same conditions.
- Review the wheel and trackpad behavior separately from the intentional section jumps.
  Prefer native wheel scrolling if the real-device comparison shows that it preserves the desired interaction and navigation behavior.
  Keep GSAP where it supplies the agreed section transitions.
- Keep prototype styles scoped to development previews, remove unused production styles introduced by those experiments, and scope similarly named decorative selectors to their own section.
  Reuse semantic color tokens for repeated UI roles and document the existing product and design decisions for future reviews.
  Keep the static App Router homepage, existing external services, and production image delivery.
- Run a final polish pass on the real production homepage and the linked policy pages.

## Testing Decisions

- Use the rendered production homepage as the primary seam for copy, layout, keyboard, motion, assets, and visitor paths.
  Exercise Privacy and Terms through their real footer links.
  Check the existing Drive folder, Google Forms, Canva viewer, and partner destinations as read-only integration boundaries.
  No new application test seams are planned.
- Assert behavior visible to visitors.
  Prefer headings, link names and destinations, focus position, readable states, and rendered motion over internal class names, timings unrelated to requirements, or helper calls.
  Follow the earlier rendered homepage checks used for the illustrated rows, section links, and book-to-phone sequence.
- Run lint and a production build.
  Use desktop, tablet, and phone widths including 320 and 390 CSS px, larger text or zoom, and keyboard and touch.
  Verify that the hero, world rows, install actions, and full-size footer island fit, read in order, and load their intended images.
  Confirm there is no unintended horizontal overflow or focus obscuration.
- Follow the Android beta, returning feedback, host, and validator paths from the homepage.
  Confirm that the beta control opens the intended Drive folder, that the named forms are reachable, and that instructions and visible availability make sense with mouse, keyboard, and touch.
  Open external pages signed out where possible without submitting forms.
  Record response or redirect evidence and separate access restrictions and timeouts from confirmed healthy links.
- Exercise Reading, skip-to-content, the button-styled section links, the footer, and shared fragments with keyboard navigation.
  Check focus, sticky-header clearance, direct loading, Back and Forward, interrupted scrolling, modified clicks, and native fallback with reduced motion or JavaScript disabled.
- Test default and reduced motion separately.
  Confirm the book morph preserves its sequence, the static variant stays still, any other long-running automatic motion can be paused and resumed as labeled, and animated content adds no decorative focus stops.
- Confirm each notice is linked, readable, and consistent with verified form descriptions.
  Check draft treatment until the owner confirms outstanding policy details.
  Compare asset and initial-request measurements using the same production mode, viewport, and cache conditions.
  Re-run the Impeccable detector and compare the final visuals against the approved identity and compact footer.

## Out of Scope

- Unity gameplay or APK distribution changes, app store publication, and a new waitlist.
- New accounts, databases, submissions, analytics, or changes to hosting.
- Editing third-party resources, partner websites, or live participation forms as part of this implementation.
- A new visual identity, a replacement hero illustration, or a larger footer.
- Inventing policy commitments, compatibility requirements, review times, or availability dates.

## Further Notes

- This is a follow-up to the landing page, pilot outreach, illustrated layout, and book-to-phone work in #1–#4.
  Preserve the newer scroll behavior and the approved compact-footer direction.
- Coordinate hero and header changes with the separate Hero and Header Navigation spec if it proceeds.
  That work owns panorama regeneration, navigation expansion, and the mobile menu.
  Apply this spec's pacing, contrast, anchor, and visitor-path checks to the resulting header and hero.
- The Impeccable audit reproduced the Reading offset problem and verified that the Drive folder and all three forms opened.
  The pilot viewer and partner .com domains timed out during that run and need independent rechecks.
  The audit did not install the APK, submit forms, or collect field performance measurements.
- Later policy publication depends on owner-confirmed facts.
  The rest of the implementation can proceed with plain-language, verified disclosures and working fallback destinations.
