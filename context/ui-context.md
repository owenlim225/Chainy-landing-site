# UI Context

Use a light, playful visual style with generous spacing, illustrated rows, and Chainy's own artwork.
Chainy leaps in front of the sun beside the headline and Android beta action on a blue sky.
The header provides a direct link to the validator section, and the hero keeps one primary Android beta action.

| Role | Token | Color |
| --- | --- | --- |
| Heading and primary text | --ink | #212f48 |
| Body copy | --copy | #45536a |
| Primary action | --accent | #454cc9 |
| Hovered action or text link | --accent-hover | #373eaf |
| Web3 heading | | #125eb5 |
| Blockchain heading | | #9b4c0c |
| AI heading | | #7137bd |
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
Set main section headings in bold navy with the key phrase in indigo, scaling from 2.35rem to 4.25rem.
Use darker shades of each phone illustration’s colors for the world headings.
Give both book links the same size as the surrounding paragraph with heavier weight and visible underlines.
Show a small magnifier at the outer corner of each illustrated book.
Use the original covers in a white preview with a close control and source link.
Keep the preview near its trigger with a mouse or keyboard, and center it on touchscreens.
Use matching landscape phone frames and illustrated minigames for all three worlds.
Keep release status and beta actions out of the worlds section.
Use the Giggle UI island scenery, characters, world illustrations and supplied Chainy branding.
Give each pilot explanation, world, and participation path its own row.
Alternate artwork sides on wider screens and stack copy above artwork on narrow screens.
Use understated text links for header navigation and raised indigo buttons with text alone for primary actions.
Compress the solid indigo shadow when a button is pressed.
Keep the sticky header above page content and preview controls. Keep the keyboard skip link within the header layer.
Place the Chainy wordmark directly on the light header and provide a motion control beside the navigation.
Keep native links, visible keyboard focus, a skip link, and alternative text for informative artwork.
Frame the thank-you heading with five illustrated animal avatars on phones and desktops.
Give the final invitation its own section above the footer, with the beta action above the seated pair.
Let the last wave become the pale footer background before the navigation links.
Show small social icons inline beside each partner name and provide a floating back-to-top arrow after scrolling.
Reveal the library, rug, contact shadows and seated readers as a unit as they enter view.
Keep the animated book and phone clear of foreground grass in “Meet Chainy”.
Loop the three activities inside steady phone frames independently of scroll position and JavaScript.
Show still poses for these activities and the download badge under reduced motion.
Loop the school, checklist, thank-you decorations, and closing island decorations continuously, including while offscreen.
Use still poses with reduced motion enabled.
Use shared semantic colors for text, actions, and interaction states while leaving illustration palettes with their artwork.
The repository-local [Giggle UI skill](../.agents/skills/giggle-ui/SKILL.md) contains the approved illustration guidance.

Preload the leaping Chainy and defer raster scenery below the fold.
Request the two small local WebP covers at low priority so opening a preview does not wait on a third-party server.
The thank-you animals and floating symbols use transparent WebP sprite sheets.
Each sprite has an explicitly sized container so it can load near the viewport without moving the surrounding content.
Load comparison styles from the development preview that uses them.
