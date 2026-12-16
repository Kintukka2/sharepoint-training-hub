# Atlas site: migration register

Every page, library, menu item and broken link the [current-state audit](../PLAN.md#14-site-wide-overhaul-the-atlas-site-as-six-html-pages) found on 15 December 2026, and what happens to it in the rebuild. Work through it top to bottom when publishing (see [`PUBLISHING.md`](PUBLISHING.md)), and tick each row off when it's done.

Actions: **Rebuild** (a new HTML page on the same URL) · **New** (a new page) · **Pointer** (a "this page has moved" page on the old URL) · **Keep** (stays as is, linked from the new pages) · **Fix** (a link or name corrected in the registry) · **Move** (to the program team's own site) · **Archive** (retire, keep the file in version history) · **Delete** (remove after a check that it's unused).

## Site pages

| Old page (`/sites/Atlas/SitePages/`) | Views | Action | New home | Built file (`sharepoint/site/`) | Done |
| --- | --- | --- | --- | --- | --- |
| `Atlas-Program-Home.aspx` (site homepage) | — | Rebuild | Atlas Program Home | `Atlas-Program-Home.html` | ☐ |
| `Atlas-Training-Hub.aspx` | 1,387 | Rebuild | Atlas Training Hub | `Atlas-Training-Hub.html` | ☐ |
| `Atlas-D365-Support-Hub.aspx` | 1,188 | Rebuild, retitled Atlas Support Hub | Atlas Support Hub | `Atlas-D365-Support-Hub.html` | ☐ |
| `Communication-Hub.aspx` | 75 | Rebuild, retitled Atlas News | Atlas News | `Communication-Hub.html` | ☐ |
| `What-is-Atlas.aspx` | 78 | Rebuild, retitled About Atlas (publish first, to prove the steps) | About Atlas | `What-is-Atlas.html` | ☐ |
| — | — | New | Getting started | `Atlas-Getting-Started.html` → `Atlas-Getting-Started.aspx` | ☐ |
| `Frequently-Asked-Questions.aspx` | 393 | Pointer | Atlas Support Hub, FAQs | `Frequently-Asked-Questions.html` | ☐ |
| `Communication-News.aspx` | — | Pointer | Atlas News | `Communication-News.html` | ☐ |
| `Communication-Archive.aspx` | 29 | Pointer | Atlas News, archive | `Communication-Archive.html` | ☐ |
| `Business-Process-Owners.aspx` | — | Pointer | About Atlas, people | `Business-Process-Owners.html` | ☐ |
| `Project-Atlas.aspx` (old home, last edited Dec 2025) | — | Pointer | About Atlas | `Project-Atlas.html` | ☐ |
| `Training/Home.aspx`, `Training/Support.aspx`, `Training/Training-resources.aspx`, `Training/Hypercare-support.aspx` | — | Archive | Getting started and the Support Hub cover them | — | ☐ |
| `Trainers/Trainers.aspx` | — | Move | Program team site | — | ☐ |
| `Staging/` (about 17 pages, including `Staging/Atlas-Photo-Gallery.aspx`) | — | Archive, then delete | Nothing links to them once the new pages are live | — | ☐ |
| `atlas-training-hub.html`, `D365 Training Hub WiseTech Global.html` (stray uploads) | — | Delete | The POC upload, replaced by the new Training Hub | — | ☐ |

The `#business-process-owners` jump on the home page URL is kept: Atlas Program Home has a section with that id. Whether a jump on the outer SharePoint page reaches into the HTML page's frame is untested: check it on the first Home upload.

## News posts

| Content | Action | Notes | Done |
| --- | --- | --- | --- |
| `Comms-Current/` (20 posts, Aug 2025 to May 2026) | Keep | Listed on Atlas News from `ATLAS_DATA.posts`. The comms team keeps writing native SharePoint posts; each new post is one line in `data.js` and a rebuild | ☐ |
| `Comms-Archive/` (3 UK pilot posts) | Keep | Shown in the archive on Atlas News | ☐ |
| `News Posts/` (16 posts that duplicate and redirect to Comms-Current) | Archive | Keep `Atlas News - 2026-01-12.aspx`: it's the only page for the 19 January 2026 outage post | ☐ |
| 5 May 2026 post: footer buttons to Staging, Safelinks-wrapped support link with a staff email in it, "05-May-202" date | Fix in the post | Point the buttons at the live pages, replace the Safelinks URL with the plain form link, fix the date | ☐ |
| 1 April 2026 post: broken AVA `.agent` link and an Outlook-tracked home link | Fix in the post | Use the AVA Teams link and the plain home URL from the registry | ☐ |
| Four oldest posts (Aug to Sep 2025) linking to Staging copies | Fix | Atlas News links to the Comms-Current copies; confirm those pages exist (marked `verify` in `data.js`) | ☐ |
| "Welcome to Atlas: Australian Holding Companies" (2025-09-23) and "Upcoming Changes to Purchasing" (2026-03-25A), not on the old blog | Keep | Now listed on Atlas News | ☐ |
| "D365 is Live for Finland and South Africa" (23 Oct 2026) | Add link | On Atlas News without a link until its page path is added to `data.js` | ☐ |
| Comms post template (banner image that links to itself, Staging buttons) | Fix the template | So new posts link to the live pages | ☐ |

## Libraries and folders

| Library or folder | Items | Action | Registry key | Done |
| --- | --- | --- | --- | --- |
| Training › D365 Procedure Guides | 36 | Keep (people have bookmarked guides) | `procedureGuides`, `procedureGuideFiles` | ☐ |
| Training › D365 Quick Reference Guides | 14 | Keep, and fix every link (old links used "Quick Reference Cards" and 404) | `quickReference` | ☐ |
| Training › D365 Templates | 8 | Keep, now linked | `templates` | ☐ |
| Training › D365 Training Recordings | 2 | Keep, now linked | `recordings` | ☐ |
| Training › D365 Recordings | 0 | Merge into Training Recordings, then delete | — | ☐ |
| Training › D365 Simulations | 1 | Keep, now linked from Getting started and the Training Hub | `simulations` | ☐ |
| Training › AVA Documentation | 1 folder | Keep | `avaDocs` | ☐ |
| Training › D365 Briefing Sessions (AU, NZ, UK) | 3 folders | Keep the files, drop the tiles: move any useful recordings into Training Recordings | — | ☐ |
| Atlas-Program (Program Documents) | 11,729 | Move | Program team site | ☐ |
| Avantiico (Private) | 729 | Move | Program team site | ☐ |
| DoCentric (Private) | 353 | Move | Program team site | ☐ |
| EFTSure (Private) | 7 | Move | Program team site | ☐ |
| AppZen (Private) | 0 | Delete after a check | — | ☐ |
| Security (Confid) | 30 | Move | Program team site | ☐ |
| Trainers | 54 | Move | Program team site | ☐ |
| D365 Atlas | 2 | Check, then move or delete | — | ☐ |
| UK UAT | 0 | Delete after a check | — | ☐ |
| Events, General, Form Templates, Style Library, Temp | 0 | Delete after a check (Style Library is a system library: leave it) | — | ☐ |
| Training Schedule (list) | 19 | Check whether it's current; move to the program team site or retire | — | ☐ |
| Site Assets | 571 | Keep (page images live here) | — | ☐ |

## Navigation

| Old menu item | Action | Done |
| --- | --- | --- |
| Home, Training › Training Hub, Training › Support Hub | Replace with the six pages: Home, Getting started, Training, Support, News, About | ☐ |
| Training › AVA | Keep as a link from Support, Training, Home and the footer (not in the menu) | ☐ |
| Program › Program Documents, vendor libraries; Admin › Security | Move to the program team site | ☐ |
| Training › Trainers › Resources | Move to the program team site | ☐ |
| DevOps, InfoVerse, D365 Atlas, Quality Assurance › UK UAT | Remove from the end-user menu | ☐ |
| Recent › Training Schedule, Recycle Bin | Remove | ☐ |

## Broken links fixed by the registry

| Was | Fix | Registry key |
| --- | --- | --- |
| Training Hub "Quick Reference Cards" tile → missing folder | The real folder, D365 Quick Reference Guides | `quickReference` |
| Support Hub "D365 Decision Support Tool" → wrong folder | The file in D365 Quick Reference Guides; AVA replaces the tool | `decisionTool`, `ava` |
| FAQ "quick reference guide" (R2R Q3, P2A Q1) → missing file | Link to the Quick Reference Guides folder; AVA answers dimension questions | `quickReference`, `ava` |
| Training Hub AVA card and 1 April post → missing `.agent` file | AVA's Teams app link | `ava` |
| Home carousel "D365 is Live for Australia" → `Atlas News - 2026-03-061.aspx` (404) | The Comms-Current post for 1 April 2026 | post in `data.js` |
| Communication Hub "Go to Program Atlas Home Page" → Staging | Every page links home through the registry | `home` |
| News Blog image and "Click here" links pointing at different posts | Each Atlas News entry has one link, built from its date | posts in `data.js` |
| "User Maintenence Form" (typo) | "Request access changes" / "user maintenance form" | `userMaintenanceForm` |
| Support Hub "COMING SOON" buttons (P2P Cost Centre Approvers, P2P Super Users) | Left out until the data is ready | — |

## People

| Change | Done |
| --- | --- |
| Sponsors, leadership and business process owners move from hand-typed web parts on the home page to `ATLAS_DATA.people`, shown on About Atlas and Home | ☐ |
| Confirm "Mark Durham" vs Mark Dunham, and "Gareth Kirby" vs Gareth Kirkby: both confirmed by their work emails | ☑ |
| Confirm what Tiffany Han's area "P2A" stands for: Plan to Analyse | ☑ |
| Add titles once confirmed (the old page didn't list them reliably: Ken Lee's and Nikhil Sehgal's showed as headings) | ☐ |
