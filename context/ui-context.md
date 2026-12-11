# UI Context

Use a light, playful visual style with generous spacing, illustrated rows, and Chainy's own artwork.
The Explorer and Android beta action lead the hero.
The header provides a direct link to the validator section, and the hero keeps one primary Android beta action.

| Role | Token | Color |
| --- | --- | --- |
| Heading and primary text | --ink | #212f48 |
| Body copy | --copy | #45536a |
| Primary action | --accent | #454cc9 |
| Hovered action or text link | --accent-hover | #373eaf |
| Visible keyboard focus | --focus | #083f8e |
| Dividers | --line | #dfe2ed |
| Page and header surface | --surface | #fff |
| Blockchain preview surface | --surface-warm | #fff2cf |
| Host invitation surface | --surface-host | #f3d5df |
| Validator invitation surface | --surface-lilac | #f4effa |
| Footer surface | --footer-surface | #e6f7ff |
| Footer text | --footer-ink | #163654 |
| Shared ocean and footer transition | --footer-ocean | #12a6cb |

Serve the local variable Nunito font as WOFF2 for headings and body copy.
Use matching landscape phone frames and illustrated minigames for all three worlds.
Keep release status and beta actions out of the worlds section.
Use the generated Explorer and world illustrations in the Giggle UI style and the supplied Chainy branding.
Give each pilot explanation, world, and participation path its own row.
Alternate artwork sides on wider screens and stack copy above artwork on narrow screens.
Use understated text links for header navigation and raised indigo buttons with a hard shadow for primary actions.
Keep the sticky header above page content and preview controls. Keep the keyboard skip link within the header layer.
Place the Chainy wordmark directly on the light header and respect reduced motion for the Explorer entrance.
Keep native links, visible keyboard focus, a skip link, and alternative text for informative artwork.
Use illustrated animal avatars in the thank-you section.
Keep the full-size illustrated island above the footer.
Show small social icons inline beside each partner name and provide a floating back-to-top arrow after scrolling.
Play the reading decorations and Android beta phone animation once when their illustrations enter view.
Loop the school, checklist, thank-you decorations, and closing island decorations continuously, including while offscreen.
Use still poses with reduced motion enabled.
Use shared semantic colors for text, actions, and interaction states while leaving illustration palettes with their artwork.
The repository-local [Giggle UI skill](../.agents/skills/giggle-ui/SKILL.md) contains the approved illustration guidance.

Keep the hero panorama on the initial load.
The reading, thank-you, and footer decorations use transparent WebP sprite sheets with density-specific variants.
Each sprite has an explicitly sized container so it can load near the viewport without moving the surrounding content.
Load comparison styles from the development preview that uses them.
