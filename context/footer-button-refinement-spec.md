# Footer and button refinement spec

Tracker: [GitHub issue #9](https://github.com/owenlim225/Chainy-landing-site/issues/9).

## Problem Statement

Visitors see boxed social icons in the footer and must reach the footer to find the back-to-top link.
Primary actions lack the raised appearance that helps them look clickable.

## Solution

Show small unboxed social icons beside each organization name, provide a floating upward arrow after scrolling, and restore a consistent hard shadow to primary action buttons.

## User Stories

1. As a visitor, I want to recognize Kamiyon Studio's social links beside its name, so that I can find its channels.
2. As a visitor, I want to recognize Cryptita Plays' social links beside its name, so that I can find its channels.
3. As a visitor, I want the icons to appear without visible boxes, so that the footer feels less cluttered.
4. As a phone user, I want social links to remain easy to tap, so that I can open the intended channel.
5. As a keyboard user, I want each social link to have a visible focus indicator, so that I can navigate it confidently.
6. As a screen reader user, I want each social link to name its organization and destination, so that I know where it leads.
7. As a visitor who has scrolled, I want a floating upward arrow, so that I can return to the top without finding the footer.
8. As a visitor at the top, I want the arrow hidden, so that it does not occupy space unnecessarily.
9. As a keyboard user, I want the arrow to have an accessible name and visible focus, so that I can use it independently.
10. As a visitor using reduced motion, I want the return action to respect my preference, so that navigation remains comfortable.
11. As a visitor, I want primary actions to look raised, so that I can distinguish them as clickable.
12. As a visitor, I want a visible pressed state, so that I receive feedback when activating a button.
13. As a mobile user, I want the floating arrow to avoid obstructing content and controls, so that I can use the page comfortably.
14. As a visitor, I want existing destinations and section navigation to continue working, so that the visual changes do not interrupt my journey.

## Implementation Decisions

- Present each organization's existing social icons inline beside its name, with no visible border, background, or individual box.
- Retain each existing social destination and its descriptive accessible name.
- Keep adequate invisible interaction areas and prevent overlap at narrow widths; wrap only when necessary.
- Replace the footer's textual back-to-top control with a floating, icon-only upward arrow at the bottom-right of the viewport.
- Show the arrow as soon as the page has scrolled away from the top and hide it at the top.
- Keep the control keyboard accessible and labeled “Back to top”; navigate to the page top and respect reduced-motion preferences.
- Apply a consistent hard drop shadow to primary action buttons throughout the site, including the header's Expert validators and Beta testers actions.
- Provide a pressed state and preserve readable contrast and visible keyboard focus.
- Preserve existing native links and destinations; avoid changing unrelated footer content.

## Testing Decisions

- Verify externally visible behavior through the rendered homepage, the highest existing user-facing seam.
- Inspect desktop and mobile layouts, including wrapping, unobstructed content, icon alignment, touch targets, and focus indicators.
- Verify the arrow is hidden at the top, appears on scrolling, returns to the top when activated, and respects reduced motion.
- Check the raised and pressed states of primary actions, including both header actions, and verify their destinations.
- Verify the social links retain their destinations and accessible names.
- Use the existing homepage smoke check as prior art for visitor journey verification, supplemented by browser checks for layout and interaction.
- Run lint and the production build.

## Out of Scope

- Changing social destinations, footer copy, or page sections.
- Adding social platforms or redesigning unrelated navigation.
- Changes to forms, game functionality, or deployment configuration.

## Further Notes

- The arrow is a persistent viewport control after scrolling, rather than a control only visible in the footer.
- The visual icons can be small while their interactive areas remain large enough for touch.
