# Animate the Chainy book-to-phone illustration

Tracker: [GitHub issue #4](https://github.com/owenlim225/Chainy-landing-site/issues/4).

## Problem Statement

The static illustration beside “Try the choice in Chainy” shows the book and cards in one pose.
The pilot story needs a visual that connects reading to playing on Android.

## Solution

Replace the illustration with a five-second SVG loop.
The controller, mortarboard, and puzzle cards fly together into the open book.
The book visibly morphs into the landscape phone from the Android beta section, holds briefly, then morphs back into an empty book before the cards return.

## User Stories

1. As a visitor, I want the animation next to “Try the choice in Chainy” so I can connect it with the explanation.
2. As a returning visitor, I want to recognize the teal book and the three original card symbols so the new illustration feels familiar.
3. As a learner, I want the cards to fly in together so the action reads as a single motion.
4. As a learner, I want the cards to accelerate and decelerate quickly so they feel like they are flying into the book.
5. As a learner, I want to see the book change shape so I can follow the transition from reading to playing.
6. As a prospective Android player, I want to recognize the purple landscape phone with the Chainy wordmark on its island screen and the yellow download badge from the beta section.
7. As a visitor, I want a brief pause on the phone so I have time to recognize it.
8. As a visitor, I want the phone to change back into an empty book so the loop has a clear reset.
9. As a visitor who scrolls to the section mid-loop, I want the sequence to repeat so I can catch each stage.
10. As a mobile visitor, I want the entire illustration to fit beside or below its copy without clipping or horizontal scrolling.
11. As a keyboard or screen-reader user, I want to continue through the page without the decorative illustration adding a focus stop or announcement.

## Implementation Decisions

- Use native SVG animation on the homepage with a five-second loop.
- Keep the three reference card colors and symbols. Move the cards on separate paths with the same start and end times and fast easeInOutCubic timing.
- Interpolate the book silhouette and page shapes into the phone frame and display.
- Reuse the Android beta phone artwork so the island and badge match exactly.
- Hold the phone briefly, reverse the morph, and show the empty book before the next flight.
- Keep the illustration decorative and skip a separate reduced-motion variant, as requested.

## Testing Decisions

- Use the rendered homepage as the only test surface, as confirmed by the project owner.
- Check the full sequence and two successive cycles at desktop and mobile widths. Confirm that the cards arrive together, the book visibly changes shape, and the phone matches the beta artwork.
- Confirm that the empty book is visible before the cards reappear, the page does not shift, and the SVG stays outside the keyboard tab order.
- Use the existing landing page build and lint checks.

## Out of Scope

New gameplay, content changes, and changes to the Android beta links or phone animation.

## Further Notes

The attached illustration supplies the visual reference for the book and cards.
The existing Android beta artwork supplies the final phone state.
