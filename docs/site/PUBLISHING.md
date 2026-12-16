# Atlas site: publishing runbook

How to take the six Atlas pages and the five pointers from this repository to the live site without breaking a bookmark. Work through [`MIGRATION-REGISTER.md`](MIGRATION-REGISTER.md) alongside it.

## Before you start

- [ ] Sign-offs: Mark Dunham endorses the project status content (Home and About), and Sehgal signs off the rollout communications. Ken's review rounds are done.
- [ ] Every link marked **verify** in [`LINK-REGISTER.md`](LINK-REGISTER.md) is checked on the site, and every **todo** is either set or accepted as hidden (unset links don't show on the published pages).
- [ ] Every item in [`CONTENT-REGISTER.md`](CONTENT-REGISTER.md) marked "verify" is checked.
- [ ] `python3 tools/build.py` runs clean, and `node tools/check-layout.mjs` prints `OK`.
- [ ] Each page passes [`QA-CHECKLIST.md`](QA-CHECKLIST.md).
- [ ] Someone with site owner rights and a Microsoft 365 Copilot licence is on hand (opening **+ New → HTML page** needs the licence).

## Build

```bash
python3 tools/build.py
```

```bash
node tools/check-layout.mjs
```

The upload files land in `sharepoint/site/`: one self-contained HTML file per page, with the fonts, photos, styles, data and links inside it. Open any of them from disk to click through the whole site: the six pages link to each other's files.

## Publish one page on an existing URL

SharePoint gives an uploaded HTML file its own `.html` address, so it can't simply replace an existing `.aspx` page. For each rebuilt page:

1. **Free the address.** In Site Pages, rename the old page's file from `Name.aspx` to `Name-legacy.aspx`. Its version history stays with it.
2. **Create the new page.** **+ New → HTML page → Upload an HTML file**, choose the built file, and name the page exactly `Name` (so it becomes `Name.aspx`).
3. **Set the title** shown in the table below.
4. **Publish**, then open the old address in a private window: it must show the new page.
5. **Check it** (see "First-upload checks").
6. Tick the row in the migration register.

| Order | Built file | Page name (URL) | Title |
| --- | --- | --- | --- |
| 1 | `What-is-Atlas.html` | `What-is-Atlas` | About Atlas |
| 2 | `Atlas-Program-Home.html` | `Atlas-Program-Home` (then **Make homepage**) | Atlas Program Home |
| 3 | `Atlas-D365-Support-Hub.html` | `Atlas-D365-Support-Hub` | Atlas Support Hub |
| 4 | `Atlas-Getting-Started.html` | `Atlas-Getting-Started` (new, no legacy page) | Getting started |
| 5 | `Communication-Hub.html` | `Communication-Hub` | Atlas News |
| 6 | `Atlas-Training-Hub.html` | `Atlas-Training-Hub` | Atlas Training Hub |
| 7 | `Frequently-Asked-Questions.html` and the other four pointers | Their old names | This page has moved |

About Atlas goes first because it's the least visited page: if SharePoint gives the new page a different file name, you find out where it costs nothing. If step 2 can't reuse the name, stop and fall back: leave the old page in place and turn it into a pointer by hand (one text web part with a button to the new page).

Retitling in SharePoint never changes a URL, so Atlas Support Hub keeps `Atlas-D365-Support-Hub.aspx`.

## First-upload checks (on About Atlas, then each page)

- [ ] Fonts show as DM Sans and DM Mono.
- [ ] Links between Atlas pages open the whole page, not just the frame. If they do nothing, set `"linkTarget": "_blank"` in `_shared/links.json`, rebuild and re-upload.
- [ ] External links (support form, AVA, D365 Production) open in a new tab. If SharePoint blocks one, a site owner adds its domain (`forms.cloud.microsoft`, `forms.office.com`, `teams.microsoft.com`, `wtg.operations.dynamics.com`) under **Site settings → HTML Field Security**.
- [ ] Site search (Ctrl K) opens, finds "301" and opens the guide.
- [ ] Whether a page remembers ticks or dismissed notices: Microsoft documents browser storage as unavailable, so expect it not to, and the page says so.
- [ ] Home only: the rollout globe draws and turns; `Atlas-Program-Home.aspx#business-process-owners` — note whether the jump reaches the owners section.
- [ ] The page reads well in the SharePoint mobile app.

## After all six are live

- [ ] Set the site navigation to the six pages: Home, Getting started, Training, Support, News, About (Site settings → Navigation). Remove every other item (see the migration register).
- [ ] Archive the legacy pages (`…-legacy.aspx`) and the Staging folder once nobody reports a broken link for two weeks.
- [ ] Fix the comms post template so new posts link to the live pages.
- [ ] Announce the new site (rollout communications need Sehgal's sign-off).

## Changing content later

| To change | Edit | Then |
| --- | --- | --- |
| A link | `sharepoint/site-src/_shared/links.json` | Rebuild and re-upload every page (all pages carry the registry) |
| A guide, person, country, post, FAQ, glossary term or notice | `sharepoint/site-src/_shared/data.js` | Rebuild and re-upload every page |
| A news post | Add one line to `posts` in `data.js` (date, kind, title, one-line summary, file name) | Rebuild; re-upload Atlas News and Home (both list posts) — or every page, since search lists posts too |
| An outage banner | Add a notice to `notices` in `data.js` with its start and end dates | Rebuild and re-upload every page before the start date. The banner hides itself after the end date |
| One page's layout or copy | That page's file in `sharepoint/site-src/` | Rebuild and re-upload that page |

Re-uploading a page: open it in SharePoint, **Edit → Replace HTML** (or upload over the page in Site Pages), then publish. Keep the page name.
