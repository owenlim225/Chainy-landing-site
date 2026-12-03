# Chainy Android beta landing page

Tracker: [GitHub issue #1](https://github.com/owenlim225/Chainy-landing-site/issues/1).

## Problem Statement

Students need one place to get Chainy for Android and tell the team how the Web3 playtest went.
Educators and subject professionals need a direct route to the assessment review with a clear explanation of the commitment.

## Solution

Create a single mobile-friendly landing page that introduces Chainy through its Explorer, a gameplay image, and the three worlds.
Give the Android beta the most prominent action and make expert review accessible from the header.

## User Stories

1. As a first-time visitor, I want to see the Explorer and a real gameplay scene so I can recognize what I will play.
2. As a learner, I want to know the game runs offline on Android so I can decide whether to try it.
3. As a curious player, I want to see what Web3, Blockchain, and AI cover so I can picture the game.
4. As a beta tester, I want to know which world to try so my feedback is relevant.
5. As an Android player, I want access to the shared APK folder so I can get the available build.
6. As a returning tester, I want a clearly named feedback link so I can report my experience after playing.
7. As a student, I want to know which languages the feedback form accepts so I can respond comfortably.
8. As an educator, I want a validator link in the header so I can jump to the review invitation.
9. As a subject professional, I want to know the scope and criteria before I open the form so I can decide whether to participate.
10. As an expert, I want to start the assessment review directly so I can choose the subject I know best.
11. As a keyboard user, I want visible focus and working section links so I can reach each action.
12. As a phone user, I want a readable layout with accessible buttons so I can use the page on the device where I will play.

## Implementation Decisions

- Use a single responsive page with native links and the supplied Chainy wordmark and app icon.
- Animate button-styled links to homepage sections with a 700 ms GSAP cubic ease-in.
  Use native anchor navigation when reduced motion is enabled.
- Use the approved Giggle UI direction for original illustrations and an actual Chainy gameplay capture for the preview.
- Present Web3 as the focus of this student playtest and all three worlds as subjects available for expert review.
- Route the primary action to beta instructions containing the APK folder and student feedback form.
- Explain that expert review covers 50 questions in one subject and link to the existing review form.
- Keep responses in the existing Google Forms and distribute builds through the shared Drive folder.

## Testing Decisions

- Exercise the rendered homepage, the public entry point shared by both audiences. The starter project supplies build and lint scripts.
- Check desktop and mobile widths for overflow, legibility, and image loading.
- Navigate with the keyboard and verify the skip link, visible focus, and section targets.
- Follow the Android beta and validator paths and verify the three external destinations without submitting participant data.

## Out of Scope

Game development, changes to either questionnaire, a separate waitlist database, and public hosting setup are outside this feature.

## Further Notes

The student form accepts English or Tagalog responses.
The review form asks about accuracy, wording, difficulty, lesson alignment, and the best answer.
The Drive folder lets the team update the APK independently of the site.

[Android build](https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing) · [Student feedback](https://forms.gle/sfaHHR5cVzp5dgtx9) · [Expert review](https://forms.gle/ZkNBuTKJkmGJHpCz5)
