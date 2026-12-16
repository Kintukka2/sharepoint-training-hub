# Atlas site: QA checklist

Run this for each page before it's published, and again after any change to the shared files. The two scripted checks catch most layout problems; the rest needs eyes and hands.

## Scripted

- [ ] `python3 tools/build.py` runs clean: every link key exists in the registry, every page is under 10 MB.
- [ ] `node tools/check-layout.mjs <page>` prints `OK`: no word alone on any line and no sideways scrolling at 360, 390, 480, 600, 768, 900, 1024, 1100, 1280 and 1440 px.
- [ ] No errors in the browser console when the page loads and when each interactive part is used.

## Look and brand (WiseTech Global Design System)

- [ ] DM Sans and DM Mono only.
- [ ] Corners 10px or less; hairline borders that darken on hover.
- [ ] No shadows and no gradients, in CSS or drawn on a canvas.
- [ ] Icon tiles and avatars are rounded squares, never circles.
- [ ] Headings have no trailing full stop; eyebrows are mono uppercase.
- [ ] The page shows its sheet number, accent and contour lines, and its navigation item is marked as current.

## Words

- [ ] Plain, end-user language: what the reader can do, not what the program is doing.
- [ ] Project status and milestones: confirmed information only. No program updates, open issues, resourcing, partners, undecided items, or unconfirmed countries or dates.
- [ ] Every name, date and number traces back to `data.js` or an approved source.
- [ ] Nothing reads as final that's only an example (sample chats and prompts say they're examples).

## Accessibility

- [ ] Text contrast 4.5:1 or more, including on coloured pills, tags and the hero.
- [ ] Every interactive element works with the keyboard alone, in a sensible order, with a visible focus ring.
- [ ] Touch targets are at least 44 × 44 px.
- [ ] Images have alt text; decorative graphics are hidden from screen readers.
- [ ] Changing results (filters, search, the triage, the quiz) are announced (`aria-live`).
- [ ] With reduced motion switched on, nothing travels, spins or rolls, and every end state still shows.
- [ ] The page works zoomed to 200%.

## Behaviour

- [ ] Every link goes where it says. Links inside the site open the whole page; links outside open a new tab.
- [ ] Unset links are hidden on the published page (a dashed "Link to add" tag shows only in the review copy opened from disk).
- [ ] Site search (Ctrl K, ⌘ K or `/`) opens from the page and finds a guide by number.
- [ ] Deep links land: `#faq-3` on Support, `#area-o2c` on Training, `#people` on About, `#glossary` on Getting started, `#archive` on News.
- [ ] Storage is an optional extra: the page works fully with it blocked, and only then says that ticks won't be kept.

## Devices

- [ ] Desktop Chrome and Edge, at 1440 and 1100 px.
- [ ] A phone at 390 px, and the SharePoint mobile app.
- [ ] Inside SharePoint's frame (after upload), not just from disk.
