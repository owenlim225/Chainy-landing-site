# Illustrated landing-page rows and stronger action contrast

## Problem Statement

The desktop layout places several unrelated explanations and participation choices next to each other.
Host and validator buttons are difficult to distinguish from their pale surroundings.
The Chainy wordmark blends into the header, and the header links have little visual affordance.

## Solution

Use one illustrated content or participation row at a time, drawing on the sequential storytelling of the Duolingo homepage.
Keep the Giggle UI art direction and use the Android beta button as the model for the main actions.

## User Stories

1. As a first-time visitor, I want to recognize Chainy and its navigation when the page first loads.
2. As a reader, I want one explanation and one relevant visual in each row so I can follow the pilot story.
3. As a learner, I want to see the actual books that inspired Chainy so I can recognize them.
4. As a prospective player, I want the playable Web3 beta and gameplay preview to appear before the Blockchain and AI previews.
5. As a beta tester, I want a prominent APK action with the feedback link nearby so I know what to do before and after playing.
6. As a host, I want a prominent request button with the pilot deck nearby so I can learn about the pilot and request a visit.
7. As a validator, I want the review commitment and action grouped together so I can decide whether to participate.
8. As a mobile visitor, I want the same reading order and appropriately sized controls.
9. As a keyboard visitor, I want an unmistakable focus indicator and working section jumps.
10. As a visitor with reduced motion enabled, I want the page and its actions to be usable without the Explorer entrance.
11. As a contributor, I want to invoke Giggle UI from this repository and reuse its approved style reference.

## Implementation Decisions

- Make each pilot explanation, world, and participation path a separate full-width row at every viewport. Pair text with artwork, alternate sides on wider screens, and stack text above art on mobile.
- Use the supplied book covers, actual Web3 gameplay, existing Chainy world art, and new Giggle UI illustrations for the practice and participation rows.
- Put the existing Chainy wordmark on a dark surface and use filled indigo navigation and action buttons with visible interaction states.
- Keep the APK, playtest feedback, host request, pilot deck, and expert review destinations with their corresponding actions.
- Use CSS for one brief Explorer entrance and button feedback. Honor reduced motion and render the hero visibly from the start.
- Install Giggle UI as a repository-local skill with its approved reference.

## Testing Decisions

- Test through the rendered homepage on desktop, tablet, and mobile. Verify row order, image loading, button and focus contrast, keyboard navigation, and original link destinations without submitting forms.
- Check the reduced-motion setting and confirm that the page remains readable during the default Explorer entrance.
- Run production build, lint, and the Impeccable detector.

## Out of Scope

Game functionality, external form edits, a new brand identity, and public deployment.

## Further Notes

The reading explanation uses a centered heading and description above an illustration of Chainy and Cryptita reading.
Both book titles link to the Cryptita Plays learning page.
The reference design uses short sequential benefit sections and a clear primary action. [Duolingo homepage](https://www.duolingo.com/)
Use WCAG AA as the contrast floor for text and visual control boundaries. [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [W3C control contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
