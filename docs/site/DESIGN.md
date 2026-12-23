# Atlas site: design guide

How the six Atlas pages look, behave and fit together. Read this with [`CLAUDE.md`](../../CLAUDE.md) (the strict rules) before changing a page.

## The idea: an atlas of D365

The site is named after the program, so it's designed as an **atlas**: a bound set of map sheets. Every page is one sheet, with:

- a **number** (01 to 06) in the source only, which orders the pages; the hero tag shows the page's name in its accent colour, so people always know where they are
- its own **accent colour**, used in its hero, its navigation mark and its highlights
- **contour lines** behind its hero, drawn from a seed that differs per page, like a different patch of the same terrain
- a **signature component** that matches what people go to that page for

**"Sheet" is a design idea only, never a word on the page.** People see each page's name and colour, not sheet numbers: the numbers order the pages in the source and seed their contour lines.

The shared parts (header, search, notice banner, footer, cards, buttons, type) never change between pages, so the family resemblance is strong. The sheet number, accent and signature give each page its own personality.

| Sheet | Page | File (`sharepoint/site-src/`) | Accent | Personality | Signature component |
| --- | --- | --- | --- | --- | --- |
| 01 | Atlas Program Home | `Atlas-Program-Home.html` | Cobalt, on Midnight | The globe: the program at a glance | The live rollout globe (from `ui-ux-design/live-globe`), three big doors, a search that opens the whole site |
| 02 | Getting started (parked, not linked) | `Atlas-Getting-Started.html` | Peach (now Training's; pick a new one if it returns) | A route: calm, one step at a time | A trail map of the first weeks, with a checklist that saves where it can |
| 03 | Atlas Training Hub | `Atlas-Training-Hub.html` | Peach | The library: find and open a guide | A shelf of guide spines by area, and an instant, filtered library |
| 04 | Atlas Support Hub | `Atlas-D365-Support-Hub.html` | Lime | The help desk: get help fast | A "what's happening?" triage that routes you to the right help |
| 05 | Atlas News | `Communication-Hub.html` | Violet | The logbook: what changed, when | A filterable timeline of dispatches, with outages called out |
| 06 | About Atlas | `What-is-Atlas.html` | WiseTech Blue | The story and the people | A milestone journey and a people directory, with rolling numbers |

## Rules from the WiseTech Global Design System

These are strict (see `CLAUDE.md`): DM Sans and DM Mono only; radius 10px or less; hairline borders that darken on hover; **no shadows or gradients**; rounded-square icon tiles and avatars, never circles; headings without a trailing full stop; mono uppercase eyebrows; text contrast at least 4.5:1; never a word alone on a line, at any width.

Motion is part of the personality, with limits:

- Every animation has a reduced-motion version (`prefers-reduced-motion`) that shows the end state.
- Motion explains something: a beam travels to a live country, a number counts up to its value, a route resolves to an answer. Nothing moves just to move.
- Durations: 120 ms for hovers, 200 ms for state changes, 420 to 640 ms for reveals. Easing `--ease-out` for things arriving.

## Tokens

All tokens are CSS custom properties in `_shared/base.css`:

- **Brand:** `--wtg-blue` `#1d1765`, `--cobalt` `#371ee1`, `--midnight` `#141e30`, `--sky` `#a7cff8`, `--sky-100`, `--violet` `#b7b3ff`, `--peach` `#ffbf98`, `--mint` `#c6ffd1`
- **More approved WiseTech colours** (registered Dec 2026, sampled from WiseTech's "Our Big Rocks" artwork on The Source, where they sit beside the brand colours above). Use these for anything new before inventing a colour:

  | Token | Hex | Text on it | Use |
  |---|---|---|---|
  | `--lime` | `#eafc88` | Ink `--ink-900` | The Support Hub's accent (tiles `.tone-lime`, nav mark `.mk-lime`, `data-accent="lime"`) |
  | `--forest` | `#1d3e46` | White | Dark tiles (`.tone-forest`); the Support Hub's `--accent-strong`, for accent text on white |
  | `--burgundy` | `#69242f` | White | Dark tiles (`.tone-burgundy`); not used yet |

- **Colour meanings:** mint (`--mint`) means *live* or *all clear* (countries live, the live dot, no outages), so keep it for that. Each page keeps its own accent: cobalt Home, peach Training (Dec 2026; it was sky), lime Support, violet News, ink About. Peach is too light for text on white, so the Training Hub's eyebrows and labels on light backgrounds use the darker orange `#b45309` (the peach `--accent-strong`, 5.0:1 on white, 4.7:1 on `--subtle`); peach itself stays for tiles, marks and text on dark. Training recordings use sky, so they don't share the page's colour. News kinds use the blue family `--news-outage`, `--news-golive`, `--news-process`, `--news-release`, `--news-site` (navy to palest cobalt).
- **Ink scale:** `--ink-900` to `--ink-50`, tuned to Midnight
- **Page accent:** `body[data-accent]` sets `--accent` (the light tint, for tiles and marks on dark), `--accent-strong` (text-safe on white), `--accent-soft` (a pale band) and `--hero-bg`
- **Shape and motion:** `--radius` 10px, `--radius-sm` 6px, `--ease`, `--ease-out`, `--spring`, `--fast`, `--norm`, `--slow`

## Page skeleton

Every page follows this shape. `tools/build.py` fills in the includes.

```html
<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atlas Support Hub</title>
<meta name="description" content="…">
<!-- @fonts: DM Sans and DM Mono, embedded by tools/build.py -->
<style>
/* @include _shared/base.css */
/* this page's own styles, prefixed with its short name (sup-, trn-, …) */
</style>
</head>
<body data-page="support" data-accent="lime" data-reviewed="2026-12-15">
<!-- @include _shared/shell.html -->
<main id="main">
  <section class="hero">
    <svg class="hero-contours" data-contours="4" aria-hidden="true"></svg>
    <div class="wrap hero-grid">…</div>
  </section>
  …
  <!-- the ask strip near the end -->
</main>
<!-- @include _shared/footer.html -->
<script>/* @include _shared/data.js */</script>
<script>/* @include _shared/shell.js */</script>
<script>
  /* this page's script: reads window.ATLAS_DATA, uses window.Atlas */
</script>
</body>
</html>
```

`data-page` must be one of `home start training support news about`. It marks the sheet index.

**Navigation lives in SharePoint (Dec 2026).** The site's own top navigation bar lists Home, Support Hub, Training Hub, About and News, with the program team's links under Program. So each page's header holds only the brand (WiseTech Global logo and Atlas Program, linking Home), Search Atlas (Ctrl K) and Get help: no page links and no phone menu. The footer still lists the pages.

## Shared components (`_shared/base.css`)

| Component | Markup | Notes |
| --- | --- | --- |
| Layout | `.wrap`, `.wrap.narrow`, `.section`, `.section.tight`, `.band` (subtle), `.band-accent`, `.band-dark`, `.grid.g-2/.g-3/.g-4`, `.row`, `.stack` | Alternate white and `.band` sections down a page |
| Type | `.eyebrow` (with `.dot`), `.h-display`, `.h1`, `.h2`, `.h3`, `.lead`, `.sec-head`, `.more`, `kbd` | Eyebrows are mono uppercase in the page's accent |
| Buttons | `.btn`, `.btn.ghost`, `.btn.inverse`, `.btn.outline-dark`, `.btn.sm/.lg`, `.icon-btn` | 44px minimum touch height |
| Tiles | `.tile` (`.sm/.lg`) with `.tone-sky/.tone-mint/.tone-lime/.tone-forest/.tone-burgundy/.tone-peach/.tone-violet/.tone-cobalt/.tone-cobalt050/.tone-ink/.tone-line` | Rounded squares, never circles |
| Cards | `.card`, `a.card`, `.card.dark`, `.card-go`, `.card-foot` | Border darkens on hover; the arrow nudges |
| Chips and tags | `.chips`, `.chip[aria-pressed]`, `.chip .count`, `.tag` (`.accent/.ok/.warn/.dark`), `.pg-pill`, `.badge`, `.live-dot` | PG pills take each area's colours from the data |
| Tabs | `[role=tablist].tabs > [role=tab].tab` + `Atlas.tabs(list)` | Arrow keys, Home and End |
| Segmented control | `.seg > button[aria-pressed]` + `Atlas.seg(el, onChange)` | Sliding thumb |
| Search field | `.field > svg.ic + input` | 48px tall |
| Accordion | `details.acc > summary (+ .acc-icon) + .acc-body` | The plus turns into a cross |
| Steps | `.steps > .step > .step-n + div > b + small` | |
| Timeline | `.timeline > .tl-item > .tl-mark + div` | |
| Progress ring | `.ring > svg > circle.ring-track + circle.ring-fill`, `.ring-label` | Set `--size` |
| Avatars | `.avatar` (`.sm/.lg`), `.avatar-stack` | Rounded squares; initials when there's no photo |
| Stats | `.stat > .stat-n[data-count] + .stat-l` | Numbers roll like an odometer when they scroll into view |
| Marquee | `.marquee > .marquee-track` (content twice) | Pauses on hover and focus; wraps when motion is reduced |
| Dialog | `dialog.modal > .modal-head + .modal-body` | |
| Tooltip | `[data-tip="…"]` | |
| Toast | `Atlas.toast("Saved")` | |
| Empty state | `.empty` | |
| Reveal | `[data-reveal]` with `style="--i:2"` for stagger | Blur fade, after Magic UI |
| Hero | `.hero > svg.hero-contours[data-contours=seed] + .wrap.hero-grid > .hero-copy + .hero-art`, `.sheet-tag > .sheet-no`, `.hero-actions`, `.hero-coords` | |
| Ask strip | `.ask-strip` | The same "still need help?" ending on each page |

## Shared runtime (`window.Atlas`, `_shared/shell.js`)

| Call | Does |
| --- | --- |
| `<a data-link="key">` | Sets the link from the registry. Inside the site, it opens with `linkTarget`; outside, in a new tab with a screen reader note. An unset link shows as inactive. `data-hash` adds a `#fragment` |
| `<a data-pg="310">` | Links to that procedure guide's PDF |
| `<a data-mail="name@…">` | An email link with the standard subject |
| `Atlas.url(key, hash)`, `Atlas.pgUrl(num)`, `Atlas.postUrl(post)` | The same, in script |
| `Atlas.refresh(el)` | Applies links, the no-lone-word rule and reveal to markup rendered after load |
| `Atlas.prose.add(".sel")` | Adds selectors to the no-lone-word rule (call before load) |
| `Atlas.tabs(list, onChange)`, `Atlas.seg(el, onChange)` | Tabs and segmented controls |
| `Atlas.roll(el, value)` | Rolls a number to a value |
| `Atlas.contours(svg, seed)` | Draws contour lines |
| `Atlas.store.get(k, d)`, `.set(k, v)`, `.ok` | Browser storage as an optional extra: safe when it's blocked |
| `Atlas.openSearch("text")` | Opens site search with text in it |
| `Atlas.toast(msg)`, `Atlas.fmtDate(iso, "long"/"short"/"month")`, `Atlas.today()`, `Atlas.initials(name)`, `Atlas.icon(id)`, `Atlas.esc(s)` | Helpers |

**Site search** (Ctrl K, ⌘ K or `/` on every page) covers the pages, actions, every procedure guide (type a number like 310), business areas, library collections, FAQs, people, the glossary and news.

**Notices** come from `ATLAS_DATA.notices`: each shows between its start and end dates, on every page or the ones listed. Add `#demo-notice` to a page's address to preview the banner.

**Review copies:** opened from disk, the six pages link to each other's built files, so the whole site can be clicked through before upload.

## Icons

The sprite in `_shared/shell.html` holds the Training Hub's icons (Lucide, ISC licence) plus `i-globe i-flag i-compass i-map i-clock i-calendar i-play i-external i-menu i-info i-route i-bulb i-key i-filter i-history i-star i-layers i-target i-zap i-arrow-ur i-user-plus i-list-checks i-question i-lock i-refresh i-atlas`, and the logos `logo-wtg`, `logo-wtg-mark` and `logo-d365`. Use `<svg class="ic"><use href="#i-name"/></svg>`. No emoji.

## Where the ideas come from

Components are rebuilt in plain HTML, CSS and JavaScript (SharePoint pages allow inline script only), then brought into the WiseTech Global design: no shadows, no gradients, square tiles.

| Pattern | Inspired by |
| --- | --- |
| Rollout globe | `Kintukka2/ui-ux-design` live-globe (itself from Magic UI's Globe and a Uiverse earth) |
| Rolling numbers | `ui-ux-design` number-roll, Magic UI Number Ticker |
| Site search | cmdk, Magic UI Command, HeroUI and Headless UI listbox patterns |
| Blur fade reveal, marquee, animated list, bento grid | Magic UI |
| Tabs, segmented control, accordion, steps, timeline, tags | Chakra UI, Ant Design, HeroUI, Headless UI (keyboard behaviour) |
| Bento cards | `ui-ux-design` bento-grid |
