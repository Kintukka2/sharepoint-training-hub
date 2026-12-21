# Atlas Training Hub: working rules

SharePoint HTML pages for WiseTech Global's Atlas Program (Dynamics 365 training). Run `python3 tools/build.py` to write the upload files; never edit the built files by hand. To share the site for review, `python3 tools/build.py --single FILE` writes Home, Support, Training, About and News as one self-contained HTML file.

- **The Atlas site** (the six-page rebuild): sources in `sharepoint/site-src/`, built into `sharepoint/site/`. Shared parts live once in `sharepoint/site-src/_shared/`: `base.css` (tokens and components), `shell.html` and `footer.html`, `shell.js` (the `window.Atlas` runtime), `data.js` (guides, people, countries, posts, FAQs, glossary, notices) and `links.json` (the link registry: every URL, once). Pages use links only by registry key (`data-link="key"`); the build fails on an unknown key and writes `docs/site/LINK-REGISTER.md`. Read `docs/site/DESIGN.md` before changing a page, and run `node tools/check-layout.mjs` after.
- **The original Training Hub pages** (POC): sources in `sharepoint/src/`, built into `sharepoint/`.

## Copy and layout rules (strict)

- **Never leave a word alone on its own line in a description or title.** That means any line, not just the last, at every screen width from 360px to desktop. `text-wrap: pretty` (and `balance` on headings) and `keepLastWordsTogether()` (its `PROSE` selector list; on site pages, add to it with `Atlas.prose.add()`) keep last lines full, and `tools/check-layout.mjs` finds any line with a single word at every width. A three-word title that wraps onto two lines always strands a word, so give it room to fit on one line (breakpoints, as for the resource cards and business areas) or change the layout. Add any new description element to `PROSE`, and check rendered line breaks at desktop and phone widths, including in-between widths such as 1100, 900, 600 and 480px, before you ship. Don't fix it by joining words that are then too wide for a narrow box; change the layout instead.
- WiseTech Global Design System: DM Sans and DM Mono only, radius 10px or less, hairline borders that darken on hover, no shadows or gradients, rounded-square icon tiles (never circles), headings without a trailing full stop, mono uppercase eyebrows.
- Text contrast at least 4.5:1, including on the coloured PG pills.

## Content rules

- **The hub is end-user facing.** The Project status section shows confirmed information only: what is live, and what comes next in general terms. Leave out program-level updates, open issues, resourcing, partners, decisions still to be made, and unconfirmed countries or dates. Before a status change is published, Mark Dunham endorses project status content and rollout communications need Sehgal's sign-off.
- Keep existing procedure guide links, folders and SharePoint pages working: people have bookmarked them.

## SharePoint HTML page limits

The page runs in a sandboxed frame: inline script only, no fetch or APIs, no form submission, 10 MB at most. Browser storage only as an optional extra: Microsoft documents it as unavailable, so wrap every read and write in try/catch, make the page work fully without it, never store anything important there, and tell people their changes won't be kept only when storage turns out to be blocked (the bookmarks in `training-hub.html` show the pattern). Links inside the site open with the link target setting (`linkTarget` in `links.json`, `CONFIG.linkTarget` on the POC pages); links outside it open in a new tab.
