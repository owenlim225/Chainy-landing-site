# Tell the Chainy story in two sections after the hero

Tracker: [GitHub issue #10](https://github.com/owenlim225/Chainy-landing-site/issues/10).

The active landing-page spec supersedes the release copy, gameplay-capture, and motion-control decisions below.

## Problem Statement

After receiving *Code Like a Cook* and the *Web3 Young Learners Encyclopedia*, learners need a clear next step.
The books introduce the concepts, but a reading handout does not give learners hands-on practice, an immediate follow-up lesson, or feedback when they apply what they read.
Without opportunities to revisit and use those ideas, it can be harder to remember them.
Educational games that teach the fundamentals of Web3, Blockchain, and AI to learners ages 12–17 are hard to find.

The homepage currently combines the learning gap and the game in one row, then introduces the books in another.
The reading characters sit beside the later book description, and the book-to-phone animation no longer appears on the homepage.

## Solution

Place two sections immediately after the hero.
“What comes after the books?” explains the learning gap and shows the existing reading characters with their floating symbols.
“Meet Chainy” shows how Chainy continues the lessons through play, using the restored book-to-phone animation.
Move the real gameplay capture to the Web3 world section.

## User Stories

1. As a learner who received the books, I want to recognize both titles, so that I know how Chainy connects to what I read.
2. As a learner who finished reading, I want a clear next step, so that I can keep learning after outreach.
3. As a learner new to emerging technology, I want a game designed for ages 12–17, so that the lessons are appropriate for me.
4. As a learner encountering a new concept, I want guided lessons, so that I can build on what I already know.
5. As a learner practicing a concept, I want minigames and challenges, so that I can apply it myself.
6. As a learner checking my understanding, I want quizzes and immediate feedback, so that I know what to revisit.
7. As a learner who needs more practice, I want opportunities to use ideas again, so that I can remember them more easily.
8. As a learner with limited connectivity, I want to know when Chainy works offline, so that I can plan when to download and play.
9. As a prospective beta tester, I want to distinguish the playable Web3 beta from the Blockchain and AI previews, so that I know what I can try today.
10. As a visitor deciding whether to try the beta, I want to see real Web3 gameplay in the Worlds section, so that I can recognize what is playable.
11. As a visitor skimming the page, I want distinct problem and solution headings with illustrations, so that I can follow the story quickly.
12. As a phone visitor, I want the copy and artwork to fit my screen, so that I can read and view both.
13. As a keyboard or screen reader user, I want the story and world links to lead to meaningful section headings, so that I can move through the page easily.
14. As a visitor sensitive to motion, I want the floating symbols to respect the pause control and both animations to respect reduced motion, so that I can read comfortably.

## Implementation Decisions

- Use “What comes after the books?” as the first heading after the hero and retain the existing Story navigation target.
- Name both books and retain existing book links. Explain the lack of immediate follow-up, hands-on practice, and feedback, and connect repeated application to remembering the material. Frame the shortage of age-appropriate games as the gap Chainy aims to address. Avoid market counts or claims that Chainy has demonstrated gains in retention.
- Move the existing reading characters and floating symbols into the problem section. Fold the useful book context into that section so it appears once.
- Use “Meet Chainy” for the next section. Describe the progression from guided lessons to minigames and challenges, then quizzes and immediate in-game feedback.
- Explain that the Android game works offline once installed. Identify Web3 as the playable beta and Blockchain and AI as previews.
- Restore the existing book-to-phone artwork in the solution section. Preserve its current one-time playback when the artwork enters view and its still open-book pose under reduced motion. Keep the existing pause behavior for the looping reading symbols.
- Keep the real gameplay capture with descriptive alternative text and its caption in the Web3 world section, alongside the existing Web3 beta action.

## Testing Decisions

- Use the rendered homepage as the acceptance surface. Extend the existing homepage smoke check where it can verify public content, order, or navigation destinations.
- At phone and desktop widths, verify that the hero is followed by the problem and solution, that the expected illustration appears in each, and that the Web3 world shows the real gameplay capture. Check for overflow, clipping, and layout jumps during animation.
- Under normal motion, verify that the reading symbols float and respond to the existing pause control. Scroll to the solution and verify that the book changes into the phone once when the artwork comes into view.
- Under reduced motion, verify that the reading artwork and open book stay still. Check the Story and Worlds links with the keyboard and confirm the decorative animations add no focus stops.
- Run lint, the production build, and the homepage smoke check.

## Out of Scope

- Changes to the hero, host section, forms, APK distribution, or game itself.
- New artwork or a redesigned animation.
- Claims about comparative learning results or measured retention.

## Further Notes

This spec refines the homepage story scope of [issue #8](https://github.com/owenlim225/Chainy-landing-site/issues/8) and restores the artwork first tracked in [issue #4](https://github.com/owenlim225/Chainy-landing-site/issues/4).
Use the current one-time playback of that artwork rather than the repeating behavior described in the original animation issue.
