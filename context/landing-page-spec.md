# Chainy Android beta landing page

Tracker: [GitHub issue #1](https://github.com/owenlim225/Chainy-landing-site/issues/1).

## Problem Statement

Students who receive *Code Like a Cook* and the *Web3 Young Learners Encyclopedia* need a next step after reading.
They need to see how the ideas work, practice a real decision in a game and get timely feedback on their answer.
Students need one place to get Chainy for Android and tell the team how the Web3 playtest went.
Educators and subject professionals need a direct route to the assessment review with a clear explanation of the commitment.

## Solution

Create a single mobile-friendly landing page that introduces Chainy through its Explorer and illustrations of the three worlds.
Give the Android beta the most prominent action and make expert review accessible from the header.

## User Stories

1. As a first-time visitor, I want to see the Explorer and an illustration for each world so I can picture what I will learn.
2. As a learner, I want to know the game runs offline on Android so I can decide whether to try it.
3. As a curious player, I want to see what Web3, Blockchain, and AI cover so I can picture the game.
4. As a beta tester, I want to know which world to try so my feedback is relevant.
5. As an Android player, I want access to the shared APK folder so I can get the available build.
6. As a returning tester, I want a clearly named feedback link so I can report my experience after playing.
7. As a student, I want a direct link to the feedback form so I can send my comments after playing.
8. As an educator, I want a validator link in the header so I can jump to the review invitation.
9. As a subject professional, I want to know the scope and criteria before I open the form so I can decide whether to participate.
10. As an expert, I want to start the assessment review directly so I can choose the subject I know best.
11. As a keyboard user, I want visible focus and working section links so I can reach each action.
12. As a phone user, I want a readable layout with accessible buttons so I can use the page on the device where I will play.

## Implementation Decisions

- Use a single responsive page with native links and the supplied Chainy wordmark and app icon.
- Open with Chainy leaping in front of the sun against a blue sky.
  Use “Read it. Now play it.”, one short introduction for first-time visitors and one action to join the Android beta.
  Describe Chainy as an offline Android adventure for ages 12–17 that turns book lessons into minigames.
  Give labeled buttons a solid shadow that compresses on press and omit decorative icons.
  Seat Chainy and Cryptita on a library rug while they read and on the island for the closing invitation.
- Keep the reading problem and the centered “Meet Chainy” introduction before the three alternating illustrated phones.
  Keep grass out of the book-to-phone animation.
  Loop the sorting, record verification and example labeling activities inside stationary phone frames without waiting for a scroll event.
  Use the header for navigation and omit the prototype chapter list.
- Loop the host school, expert review checklist, thank-you animals and symbols, and closing island waves and decorations continuously, including while offscreen. Use still poses for reduced motion.
- Give the thank-you and the closing invitation separate sections on this page.
  Place five animal avatars around the thank-you text at all widths.
  Put the final Android beta link above the seated pair and join the island to the footer with layered waves.
  Keep the footer links on pale blue.
- Provide a single header control to pause and resume the illustrations, phone activities and book animation.
- Lead “What comes after the books?” with both linked titles and explain what each book introduces.
  Preview the original cover from either the linked title or its matching book in the library.
  Support hover, keyboard focus and touch, and keep both source destinations accessible.
  Ask which wallet details a student would share with a friend.
  Carry the same example into “Meet Chainy” through a guided lesson, a minigame and the instant feedback from a review quiz.
- Keep the hero heading clear of the sticky header at phone widths.
- Explain that the installed beta plays offline and that downloads and updates need internet access.
- Explain that hosted playtest facilitators can collect in-game results by scanning a QR code from each learner’s device.
- Animate button-styled links to homepage sections with a 700 ms GSAP cubic ease-in.
  Use native anchor navigation when reduced motion is enabled.
- Introduce the full game in “Meet Chainy” and keep installation instructions in the Android beta section.
- Give each world the same illustrated phone layout without status labels or beta actions.
- Present Web3 as the focus of this student playtest and all three worlds as subjects available for expert review.
- Route the primary action to beta instructions containing the APK folder and student feedback form.
- Explain that expert review covers 50 questions in one subject and link to the existing review form.
- Keep responses in the existing Google Forms and distribute builds through the shared Drive folder.

## Testing Decisions

- Exercise the rendered homepage, the public entry point shared by both audiences. The starter project supplies build and lint scripts.
- Check desktop and mobile widths for overflow, legibility, and image loading.
  Verify the four cover triggers, dismissal, source links and fallback links using the [release guide](../docs/book-previews-and-release.md).
- Navigate with the keyboard and verify the skip link, visible focus, and section targets.
- Follow the Android beta and validator paths and verify the three external destinations without submitting participant data.

## Out of Scope

Game development, questionnaire changes and a separate waitlist database are outside this feature.
Releases use the existing Vercel project after preview verification.

## Further Notes

The student form accepts English or Tagalog responses.
The review form asks about accuracy, wording, difficulty, lesson alignment, and the best answer.
The Drive folder lets the team update the APK independently of the site.

[Android build](https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing) · [Student feedback](https://forms.gle/sfaHHR5cVzp5dgtx9) · [Expert review](https://forms.gle/ZkNBuTKJkmGJHpCz5)
