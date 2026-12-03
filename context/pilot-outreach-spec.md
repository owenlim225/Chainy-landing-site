# Chainy pilot outreach and in-game thank-you

## Problem Statement

Readers of Cryptita Plays’ books need a way to try the ideas in context.
The current landing page gives students and validators a way to participate, but schools and community groups need their own path to request a hosted playtest.

## Solution

Tell the pilot story directly on the one-pager in the Giggle UI style and link to the Canva primer.
Explain how Chainy turns reading into practice, offer routes for playtesters, hosts, and validators, and illustrate the optional in-game thank-you.

## User Stories

1. As a learner, I want to see how books and gameplay work together so I can understand what the pilot adds.
2. As a visitor, I want to learn about Cryptita Plays and its outreach so I can understand its role in the pilot.
3. As a student, I want to see what the game lets me do and which world the pilot covers so I know what to try.
4. As a school or community organizer, I want to request a hosted beta so the team can discuss a visit with me.
5. As a prospective host, I want a clickable primer so I can share the pilot with colleagues.
6. As a subject expert or educator, I want a direct route to the assessment review so I can improve the questions.
7. As a validator or beta tester, I want to know I may be invited to appear as an animal avatar so I understand the optional thank-you.
8. As a contributor, I want to choose whether to be acknowledged so I control how my contribution appears.
9. As a keyboard or mobile visitor, I want usable links and readable sections so I can participate from my device.

## Implementation Decisions

- Explain the reading-to-practice gap, Chainy’s offline Android lessons, and the Web3 pilot. Present Blockchain and AI as previews in the pilot context.
- Retain the APK, student feedback, and expert review destinations. Add a dedicated host action and a clickable Canva primer.
- Make a separate Google Form from the expert form template. Ask the adult organizer for contact details, school or organization, location, approximate group size, and availability. Use the published responder link for the host action.
- Thank selected validators and beta testers with the possibility of an in-game animal avatar, subject to their agreement. Use a sample avatar and keep individual credits in the places contributors opted into.
- Describe Cryptita Plays based on its own public profiles and the pilot deck.

## Testing Decisions

- Verify the rendered homepage at mobile and desktop sizes, including keyboard access and the three participation paths.
- Check the primer and the host responder form as a signed-out visitor. Inspect the host questions and confirm the expert questionnaire was preserved. Use preview or read-only checks so production response counts stay accurate.
- Verify type checking through the production build and run lint.

## Out of Scope

Selecting participants for credits, adding avatars to the Unity game, publishing a roster of named reviewers, and deploying the website.

## Further Notes

The [view-only pilot deck](https://canva.link/g2z998jenakim4q) provides the narrative and visual reference.
The [expert review form](https://forms.gle/ZkNBuTKJkmGJHpCz5) documents its existing optional acknowledgment choices.
The [host intake form](https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform) is the responder destination for school and community organizers.
