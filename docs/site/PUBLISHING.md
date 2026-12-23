# Atlas site: publishing runbook

How the five Atlas pages went live on 21–24 December 2026, and how to publish changes from here. Work through [`MIGRATION-REGISTER.md`](MIGRATION-REGISTER.md) alongside it.

## What the live site looks like

- **Five HTML pages**, uploaded with **Create or upload → Upload HTML page** in Site Pages. SharePoint names an uploaded HTML page `<name>.html`, so each new page has its own address next to the old `.aspx` one:

  | Page | Address (`/sites/Atlas/SitePages/`) | Built file (`sharepoint/site/`) |
  | --- | --- | --- |
  | Atlas Program Home | `Atlas-Program-Home.html` | `Atlas-Program-Home.html` |
  | Atlas Support Hub | `Atlas-D365-Support-Hub.html` | `Atlas-D365-Support-Hub.html` |
  | Atlas Training Hub | `Atlas-Training-Hub.html` | `Atlas-Training-Hub.html` |
  | About Atlas | `What-is-Atlas.html` | `What-is-Atlas.html` |
  | Atlas News | `Communication-Hub.html` | `Communication-Hub.html` |

  `links.json` points every page link at these `.html` addresses. Getting started is parked and not uploaded.
- **The site navigation** (the blue SharePoint bar) holds the pages: Home, Support Hub, Training Hub, About, News, then Program (Team, Admin, Tools). The pages' own header has only the brand, Search Atlas and Get help.
- **Old addresses** (`Atlas-Program-Home.aspx`, `Atlas-Training-Hub.aspx`, `Atlas-D365-Support-Hub.aspx`, `Communication-Hub.aspx`, `What-is-Atlas.aspx`, `Frequently-Asked-Questions.aspx`, `Communication-News.aspx`, `Communication-Archive.aspx`) each hold a copy of one native SharePoint page, **"Atlas has moved"** (`REDIRECT.aspx`), with links to the new Home, Support Hub and Training Hub. The originals were kept as `<name> Copy.aspx` and are in the Recycle bin. `Business-Process-Owners.aspx` and `Project-Atlas.aspx` were deleted. The pointer files the build writes from `moved.json` were not used, because an uploaded HTML file can't sit on an `.aspx` address.
- **The homepage** (`/sites/Atlas`) is `Atlas-Program-Home.aspx`, the "Atlas has moved" page, until a site owner sets `Atlas-Program-Home.html` as the homepage. Site Pages doesn't offer **Make homepage** for an HTML page, so that is done in site settings or with a script.

## SharePoint behaviour found on the first upload

- **An uploaded HTML page is named `.html`.** It can't take over an existing `.aspx` address, so the old pages stay on their addresses as pointers (above).
- **Outside links only open if their address is written in the file as a link.** A link whose address the page's script sets when it loads shows "This link can't be opened", even after HTML Field Security allows the domain. `tools/build.py` (`allow_links`) therefore writes every registry URL into each page as a hidden link before `</body>`. Links within SharePoint (guides, folders, other pages) always open.
- **Script can't open a new tab or window.** `window.open` returns nothing, so every outside link is a plain `<a target="_blank">`. "Find in the directory" opens in the same tab.
- **A page is a draft until you click Publish page.** Editors see drafts, even in a private window, but readers don't, so publish every page and check with a reader.

## Before a change goes live

- [ ] Project status content (countries, entities, dates, What's next) is endorsed by Mark Dunham, and rollout communications by Nikhil Sehgal.
- [ ] `python3 tools/build.py` runs clean, and `node tools/check-layout.mjs` prints `OK`.
- [ ] Each changed page passes [`QA-CHECKLIST.md`](QA-CHECKLIST.md).

```bash
python3 tools/build.py
```

```bash
node tools/check-layout.mjs
```

## Re-upload a page

1. In **Site Pages**, delete the page's `.html` file. Its address stays free for the new upload.
2. **Create or upload → Upload HTML page**, and choose the new file from `sharepoint/site/`.
3. Open it and check: the header (logo, Search Atlas, Get help), one outside link (support form or AVA), and Ctrl K search for `310`.
4. **Publish page.** The page keeps its address, so the site navigation and every link to it still work.

A change to `links.json` or `data.js` reaches every page, so re-upload all five. A change to one page's source needs only that page.

## Sharing a review copy

`python3 tools/build.py --single FILE` writes Home, Support, Training, About and News as one self-contained HTML file to send or open anywhere.

## Still to do

- [ ] Set `Atlas-Program-Home.html` as the site homepage (Mark Dunham), then check `/sites/Atlas` as a reader.
- [ ] Send the announcement once Nikhil Sehgal has signed it off.
- [ ] Two weeks after go-live with no broken-link reports, delete the `… Copy.aspx` backups.
- [ ] Fix the comms post template and the 1 April and 5 May 2026 posts so they link to the live pages.

## Changing content later

| To change | Edit | Then |
| --- | --- | --- |
| A link | `sharepoint/site-src/_shared/links.json` | Rebuild and re-upload every page (all pages carry the registry and the allowed links) |
| A guide, person, country, post, FAQ, glossary term or notice | `sharepoint/site-src/_shared/data.js` | Rebuild and re-upload every page |
| A news post | Add one line to `posts` in `data.js` (date, kind, title, one-line summary, file name) | Rebuild; re-upload every page, since Home, News and search all list posts |
| An outage banner | Add a notice to `notices` in `data.js` with its start and end dates | Rebuild and re-upload every page before the start date. The banner hides itself after the end date |
| One page's layout or copy | That page's file in `sharepoint/site-src/` | Rebuild and re-upload that page |
| The site navigation | **Edit navigation** in the blue bar | Nothing to rebuild |
