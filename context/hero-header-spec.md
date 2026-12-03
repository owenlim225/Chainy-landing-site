# Hero and header navigation spec

Tracker: [GitHub issue #6](https://github.com/owenlim225/Chainy-landing-site/issues/6).

## Problem Statement

Visitors opening the landing page see only part of the illustrated hero scene, while the opaque header occupies space above it.
The header also lacks direct access to the page's sections and both participation paths.

## Solution

Regenerate the island panorama and compose the hero so most of the scene is visible on first open.
Place a transparent sticky header over the hero, provide section navigation and prominent participation buttons, and make the header approximately 85% opaque white after scrolling.

## User Stories

1. As a first-time visitor, I want to see most of the hero illustration on opening the page, so that I can immediately appreciate the scene.
2. As a visitor, I want to recognize Chainy and Cryptita in the island setting, so that the hero retains the site's visual identity.
3. As a visitor, I want readable hero copy over a clear sky, so that I understand the invitation.
4. As a desktop visitor, I want the hero and header to fit within the first viewport, so that the artwork is visible without scrolling.
5. As a phone visitor, I want readable copy and artwork in a responsive hero, so that I can understand the page on a small screen.
6. As a visitor, I want a transparent header at the top, so that the hero extends behind it.
7. As a scrolling visitor, I want a translucent white sticky header, so that navigation stays legible over page content.
8. As a visitor returning to the top, I want the header to become transparent again, so that the hero regains its original appearance.
9. As a visitor, I want links to Story, Worlds, Host, and Thank you, so that I can reach those sections directly.
10. As a validator, I want a prominent Expert validators button, so that I can find the review invitation.
11. As a beta tester, I want a prominent Beta testers button, so that I can find the Android beta instructions.
12. As a mobile visitor, I want a menu containing the same destinations, so that navigation remains usable on a narrow screen.
13. As a keyboard user, I want to open and close the menu and follow links, so that I can navigate without a pointer.
14. As a mobile visitor, I want the menu to close after choosing a destination, pressing Escape, or toggling it again, so that it does not obscure the page.
15. As a visitor using reduced motion, I want navigation and the hero to remain usable, so that motion is not required.

## Implementation Decisions

- Regenerate the existing rounded illustrated island panorama with Chainy and Cryptita prominent in the lower scene and relatively clear sky behind the headline and actions.
- Compose the desktop hero and header within the initial viewport so most of the image is visible; allow a taller mobile hero where needed for legibility.
- Overlay a sticky header on the hero. At the top it is transparent; after scrolling it uses approximately 85% opaque white with a subtle blur or border for contrast, and returns to transparent at the top.
- Arrange the desktop header as the wordmark, flexible space, plain text Story, Worlds, Host, and Thank you links, then filled Expert validators and Beta testers buttons.
- Link these controls to their respective homepage sections, preserving existing participation destinations and section navigation behavior.
- On phones, provide a menu with the same destinations. Close it after selection, Escape, or a second toggle; expose its expanded state and maintain keyboard access and visible focus.
- Respect reduced motion and preserve readable text and accessible contrast across header states.

## Testing Decisions

- Test external behavior through the rendered homepage, the existing shared entry point, rather than component internals.
- Inspect first-open desktop and phone layouts for image visibility, legibility, clipping, contrast, and horizontal overflow.
- Scroll away from and back to the top to check the header states, and exercise every section and participation link with pointer and keyboard.
- Check the mobile menu toggle, selection, Escape handling, focus visibility, and reduced-motion behavior.
- Follow existing project practice: run lint and production build and inspect responsive layouts, without submitting live forms.

## Out of Scope

Changes to the game, participation forms, build distribution, public deployment, and unrelated page content are outside this spec.

## Further Notes

The mobile hero may extend beyond one viewport to preserve readable content and artwork.

