# Chainy book previews and release checks

## Reader experience

Open **The books** in the [Chainy homepage](https://itschainy.vercel.app/#story).
The two title links and the two books in the library illustration show the corresponding covers.

- Hover over a title or an illustrated book, then move onto the cover to follow its resource link.
  Clicking a title with a mouse still opens the original resource.
- Tab to a title to preview its cover.
  Enter follows that title’s link.
  Tab moves through the close control and the resource link.
  Escape closes the preview.
- On a touchscreen, tap a title or an illustrated book for a centered preview.
  Tap the cover or the resource link to continue.
  Tap the close control or outside the preview to dismiss it.
- With JavaScript disabled or the Popover API unavailable, the ordinary links still work.

## Artwork and implementation

Both covers come from the [Cryptita Plays learning section](https://cryptitaplays.com/#learning).
The local WebP files preserve the original artwork and transparent backgrounds at 640 pixels wide.
Only the cover images are stored here.

| Title and credit as listed by the partner | Source artwork | Site asset | Link from the preview |
| --- | --- | --- | --- |
| *Code Like a Cook*, GANAP with Eli (Eli Rabadon) | [Original PNG](https://cryptitaplays.com/images/cook-cover.png) | [WebP](../public/chainy/code-like-a-cook.webp) | [Cryptita Plays learning page](https://cryptitaplays.com/#learning) |
| *Web3 Young Learners Encyclopedia*, Arshelene Lingao (Cryptita Plays) | [Original PNG](https://cryptitaplays.com/images/encyclopedia-cover.png) | [WebP](../public/chainy/web3-young-learners-encyclopedia.webp) | [Bitget PDF](https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf) |

The [book preview component](../app/book-preview.tsx) keeps each book’s title, cover, dimensions and destination together.
The [story text](../app/page.tsx) and [library scene](../app/reading-scene.tsx) both use that component.
The [styles](../app/book-preview.css) position the illustrated targets as percentages of the 600 × 450 scene.
Recheck their alignment whenever the reader artwork or crop changes.
Native popovers keep covers out of the page layout.
The short reveal respects reduced motion and the site pause control.

## Release sequence

1. Run `npm ci` on a fresh checkout.
   Run `npm run lint` and `npm run build`.
   Use `npm start` to serve that build and run `node scripts/homepage-journeys-smoke.mjs http://localhost:3000/` in another terminal.
2. Push the reviewed revision to the GitHub `staging` branch.
   Wait for the Vercel preview for that commit to become ready.
   If the preview requires authentication, use the authorized Vercel account.
   Keep preview protection enabled.
3. Check both title links and both illustrated books on desktop and mobile.
   Verify the cover matches the title, the panel stays inside the viewport, and both dismissal and navigation work.
   Check the beta instructions, host and expert links, keyboard navigation and motion controls.
   Avoid submitting any forms.
4. Promote the verified revision to `main` with a fast-forward when the branch history allows it.
   If the base changed, integrate the new work on staging and verify again.
5. Confirm the Vercel production deployment is ready for that revision.
   Check the [primary domain](https://itschainy.vercel.app/) and [project alias](https://chainy-landing-site.vercel.app/).
   Run `node scripts/homepage-journeys-smoke.mjs https://itschainy.vercel.app/` and repeat the browser checks.

The [smoke script](../scripts/homepage-journeys-smoke.mjs) checks the server-rendered page order, participation paths, four book triggers, matching image URLs and image responses.
Browser checks cover hover, keyboard, touch, image rendering and motion.
