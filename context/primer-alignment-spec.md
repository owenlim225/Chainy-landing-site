# Restore the primer-led Chainy landing page

Tracker: [GitHub issue #8](https://github.com/owenlim225/Chainy-landing-site/issues/8).

## Problem Statement

The one-page site gives a wallet recovery example enough prominence to make Chainy look like a narrower game than the project describes in its primer.
The opening also has an extra audience CTA and a motion control.
The mobile Menu looks visually disconnected from the other controls.
Code Like a Cook is shown without a link, and the Android beta instructions are longer than visitors need to get started.

## Solution

Use the [Chainy Canva primer](https://canva.link/qpc85o93c965m0h) as the main source for the homepage's description of the game, learning goals, and pilot.
Bring the reading-to-practice story back to the foreground, with the Android beta as the primary action.
Remove the extra hero controls, make Menu feel like part of the same interface, link both books consistently, and shorten the beta section.

## Product facts from the primer

- Slides 1–4 frame Chainy as a capstone game that helps learners ages 12–17 put what they read about emerging technology into practice.
  *Code Like a Cook* introduces Solidity through cooking, and *Web3 Young Learners Encyclopedia* explains Web3 terms.
  On Web3 Island, learners meet characters, ask about concepts and collect terms, practice in minigames, and answer a review quiz.
  The Android game works offline and saves lesson and quiz progress on the device.
- Slide 2 gives the Web3 pilot a specific learning question. Can learners apply what they read during outreach to decide which wallet details are safe to share?
  Slide 5 shows a gameplay capture of Safe Address Handoff alongside illustrated Web3 activity previews.
  Use the capture to illustrate the pilot's learning question within the wider game story.
- Slide 6 identifies Blockchain and AI as worlds in development and their illustrations as previews.
  Label them accordingly wherever they appear.
- Slides 7–10 describe the Cryptita Plays outreach playtest, learner feedback, and expert review of the question banks.
  Keep these participation routes in their respective sections, with the Android beta as the primary hero action.

## User Stories

1. As a first-time visitor, I want the first screen to explain what Chainy is for so that I understand the game's purpose.
2. As a learner, I want to see how the books connect to playing Chainy so that I understand what the game helps me practice.
3. As a learner, I want the page to distinguish the game's broader topics from the currently playable Web3 beta so that I know what is available to try.
4. As a beta tester, I want a single clear action in the hero so that I can get to the Android build quickly.
5. As a returning tester, I want a short, clearly labeled feedback link so that I can respond after playing.
6. As a learner, I want an understandable download instruction so that I know the button opens the Android build folder in Google Drive.
7. As a participant, I want to know that Google Forms collects my email before I open feedback so that I can find the privacy information.
8. As a reader, I want to open Code Like a Cook from its title so that I can find the resource shown on the page.
9. As a reader, I want both book titles to use the same link treatment so that I can tell that both are clickable.
10. As a phone visitor, I want a recognizable Menu control that matches Chainy’s other controls so that navigation feels consistent.
11. As a keyboard visitor, I want to identify, open, and close Menu and follow a section link so that I can navigate without touch.
12. As a visitor who prefers less motion, I want the page to remain readable with still artwork so that I can use it comfortably.
13. As a host or reviewer, I want my existing route grouped with its corresponding section so that I can find it without crowding the hero.
14. As a project contributor, I want future homepage copy changes to use the primer as their reference so that design feedback does not redefine the game.

## Implementation Decisions

- Treat the supplied Canva primer as the source of truth for product positioning and the pilot narrative. Use the audit as a source of usability findings.
  Lead with the reading-to-practice purpose and introduce the current Web3 beta in the supporting copy.
  Suggested hero copy is “Explore emerging technology with Chainy” followed by “Turn what you read into practice in an offline Android game for ages 12–17. Try the Web3 beta.”
  Remove the standalone recovery-phrase question from the lead story. Use Safe Address Handoff as a supporting gameplay example in the Web3 section.
- Remove the hero link labeled “For schools and community groups” and the visible “Pause looping motion” control.
  Keep the primary Android beta action.
  Keep the dedicated host section and its form for the primer's outreach playtest, with the host entry available through navigation.
  This interprets the request as removing the extra hero link, while preserving the primer's host route.
- Keep still artwork with reduced motion enabled, and give any retained automatic decorative animation one pass of five seconds or less before it settles.
  Remove the pause-only wiring when it has no remaining consumer.
  Keep section jumps, focus, and browser history behavior separate from decorative motion.
- Style the mobile Menu using the site's existing rounded button shape, typography, and interaction states.
  Use a clearly named label and a disclosure indicator that reflects the open state.
  Preserve keyboard focus, Escape, closing after selection, and native section destinations.
  Coordinate visual and interaction changes with the separate hero and header work in #6.
- Link *Code Like a Cook* and *Web3 Young Learners Encyclopedia* as their respective book titles, grouped together and styled consistently.
  Keep the verified encyclopedia destination.
  Use the owner-confirmed [Cryptita Plays learning page](https://cryptitaplays.com/#learning) for *Code Like a Cook*.
- Reduce the Android beta section to one short instruction and the download and feedback actions.
  For example, “Download Chainy for Android, play the Web3 world, then share your feedback.”
  Keep the Google Drive destination clear and the verified email-collection note with its Privacy link compact.
  Keep install help as a short secondary link if needed.
  Remove repeated instructions, the long numbered list, and unsupported compatibility or release details.

## Testing Decisions

- Test through the rendered production homepage, the existing shared entry point for the copy, resource links, Android beta, and header.
  Review the hero and story wording against slides 1–4.
  Check that the Web3 capture and illustrated previews are labeled distinctly, and that Blockchain and AI are marked in development, as shown on slides 5–6.
- Verify at narrow phone and desktop widths that the hero has one primary CTA, the extra audience and motion controls are absent, Menu matches the site's controls, and the beta section can be scanned quickly.
  Verify Menu with keyboard and touch, visible focus, Escape, selection, and section heading clearance.
- Follow both book links in a signed-out browser and verify each matches the named resource.
  Check the Drive folder, feedback form, Privacy link, and retained host and validator routes without submitting forms.
  Run lint, production build, and the existing homepage smoke checks with updated expectations for visible copy.
- Verify default and reduced motion in a production browser.
  Check that retained decorative animation settles, and that section navigation still works with reduced motion or without JavaScript.

## Out of Scope

- Changing the Unity game, the pilot's scope, participation forms, or Android build distribution.
- Reintroducing a new game premise or reorganizing unrelated sections.
- Finalizing policy drafts or making release, compatibility, or accessibility compliance claims.

## Further Notes

- All ten slides of the Chainy Pilot pitch deck were reviewed in Canva.
  Use the [Chainy Canva primer](https://canva.link/qpc85o93c965m0h) alongside this spec when reviewing copy.
- The project has a verified encyclopedia destination and an owner-confirmed learning-page destination for *Code Like a Cook*.
  Check the confirmed learning link in a signed-out browser during implementation.
- This spec supersedes the positioning, hero control, and beta copy decisions from #5 where they conflict with the corrections above.
