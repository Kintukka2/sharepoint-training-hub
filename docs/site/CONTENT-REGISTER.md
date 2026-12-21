# Atlas site: content register

Every section of every page: where its content comes from, who owns it, and what has to be checked before the page goes live. Shared data lives in `sharepoint/site-src/_shared/data.js` (`ATLAS_DATA`); links in `_shared/links.json` (see [`LINK-REGISTER.md`](LINK-REGISTER.md)).

**Status:** **Ready** comes from an approved or checked source · **Verify** needs checking against the site or with its owner · **Example** is illustrative and says so on the page · **To add** is waiting on content.

**Owners** are proposed: confirm them when governance is agreed.

## Sign-off gates

- Project status and milestones (Home, About): **Mark Dunham** endorses before any change goes live.
- Rollout communications, including the launch of this site: **Sehgal** signs off.
- Each business area's guides, starter guides and FAQs: that area's **business process owner**.

## Shared data

| Data | Used on | Source | Owner | Status |
| --- | --- | --- | --- | --- |
| `areas`, `pgs` (35 procedure guides, file names, area colours; PG 360 added Dec 2026) | Home, Training, search | The current Training Hub, matching the D365 Procedure Guides library | Training team | Ready |
| `starterGuides` (three guides per area for new starters) | Getting started | A first pick | Each area's BPO | Verify |
| `collections` (item counts) | Training, Home | The 15 Dec 2026 audit | Training team | Verify the counts at publishing |
| `countries` (5 live countries, go-live months, entity counts) | Home, About, search | The program's Delivered summary (go-live months) and Mark Dunham's Atlas update to the CFO, Dec 2026 (2 NZ + 6 UK + 17 AU + 1 FI + 1 ZA = 27 legal entities) | Mark Dunham | Ready |
| `countries[].entityList`, `cw` (each country's D365 legal entities and their CargoWise One branch or ledger codes) | Home (country pop-up) | The Training Hub POC: Wilson Yan's Teams message (11 Feb 2026) and the go-live posts; NZ 230A, UK 156A, 176A, 202A, 203A, 209A and AU 182B, 184A from Chris Spiropoulos's legal entity setup workbook (*WTG - AU - 00.ADM.01.OA.CFG.01 - Configuration - Legal Entities.xlsx*, Atlas-Program library), added Dec 2026 | Mark Dunham | Verify: NZ 2 of 2 and UK 6 of 6 are complete; AU has 16 of 17, and the pop-up says one more will be added. NZ, UK and the two added AU entities have no CargoWise One codes yet. The "apart from Containerchain AU and CCES" wording is removed for now (Dec 2026) from the Australia note, milestone and go-live post, and the POC |
| `next` (7 next countries: Wave 2 Sweden, the Netherlands, Belgium; Wave 3 Switzerland, France, Italy, Spain) | Home (globe, What's next), About (journey) | Mark Dunham's Atlas update to the CFO and Deployment journey slide, Dec 2026 | Mark Dunham | Ready: marked Next with no dates, never as live |
| `whatsNext`, `statusUpdated` | Home | The current Training Hub | Mark Dunham | Ready, re-endorse on change |
| `milestones` | About | Go-live posts and the comms history | Mark Dunham | Verify the June 2025 pilot wording |
| `people` (sponsor, leadership, program team, BAU Support, BPOs) | Home, About, Support, search | The current home page; Mark Dunham's Atlas org chart (Dec 2026) | Program office | Sponsor: Jeff Howard (Chief Financial Officer) only, from Mark Dunham (Dec 2026). Program team (20) and BAU Support (5). Job titles for all 39 people come from the Microsoft 365 directory (Dec 2026), as written there; vacancies and the Avantiico partners are left out. The steering committee (group `steerco`) shows as cards in the sponsor's section, without its optional members. Everyone has a directory link (`oid`, `mail`), Jeff Howard and Kaustubh Phatak included (Dec 2026), and the About orbit holds the same 39 people as the directory. Photos: 17 added from their Microsoft 365 profiles (Dec 2026); April Pei, Taran Crowley-Sweet, Neil Werry, Kuldeep Shrotriya, Trent Walsh, Anwer Ali, Navneet Kaur and Praneeth Gandra have no profile photo and stay on initials (confirmed Dec 2026). Leadership is the program leadership team (PLT) Mark Dunham named in Dec 2026: Mark, Jun Hung Lee, Ken Lee, Adam Buckle, Nikhil Sehgal and Kaustubh Phatak. Sally Vukoja, Neil Werry, Chris Spiropoulos and Trent Walsh moved to the program team and Jerry Lui to BAU Support, keeping their links. BPOs: ready, everyone has `oid` and `mail`, so "Find in the directory" opens their profile card |
| `posts` (21 posts) | News, Home, search | The audit's News Blog and Archive lists | Comms | Verify: summaries are written from titles only; check the posts marked `verify`; add the Finland and South Africa post's page |
| `notices` | Every page (banner), News | — | Comms | Add one for each planned outage |
| `faqs` (12 general answers) | Support, search | The current Training Hub's support section and the site's own features | Support team | Verify; the area FAQs (P2P 7, O2C 5, R2R 3, Tax 2, P2A 5) are to add, rewritten in the present tense |
| `glossary` (15 terms) | Getting started, search | Written for the site | Training team | Verify the definitions |

## Atlas Program Home (sheet 01)

| Section | Content source | Status |
| --- | --- | --- |
| Hero and search | Site copy; search covers the shared data | Ready |
| Rollout globe | `countries`, `hub`, `next` (dashed outlines and Next chips; `SHOW_NEXT` turns them off) | Ready |
| Stats (5 countries, 27 entities, 38 ledgers, 200 D365 users, 61 support documents) | Countries and entities from `countries`; support documentation is the total of the five `collections` counts; D365 users is `d365Users` | Verify: 38 ledgers (from Mark's Deployment journey slide, Wave 1 split one each for Finland and South Africa) and 200 D365 users are marked Placeholder on the page until confirmed; the collection counts are from the audit |
| Three doors, six sheets | `pages` | Ready |
| What's new | Removed (Dec 2026): Atlas News carries the updates. An "All news" link sits under Project status | — |
| Project status | `countries`, `whatsNext`, rollout contacts | Mark Dunham endorses |
| The Atlas Team (`#business-process-owners`, kept for old links; it was Business process owners) | `people`: everyone once, with their directory job title, in two rows | Ready |
| AVA band | Approved AVA copy from the Training Hub; the chat is labelled Example | Example |

## Getting started (sheet 02)

**Parked (Dec 2026).** The page stays in the sources and the build (`Atlas-Getting-Started.html`) but nothing on the site links to it: `parked: true` on its entry in `data.js` takes it out of the Home cards and site search, and its links are gone from the nav, menu and footer. Home's third door now goes to About, and Support's "New to D365?" card goes to the Training Hub's business areas. The glossary only lives on this page, so it's out of site search while the page is parked. To bring it back: remove `parked`, and add the nav, menu and footer links again.

| Section | Content source | Status |
| --- | --- | --- |
| Route checklist (13 steps) | Site copy; links from the registry | Ready; steps with unset links hide until set |
| Your area in three guides | `starterGuides` | BPOs confirm |
| Short videos | `introVideo`, `avaVideo`, `navigateVideo` | To add: the section hides until a video link is set |
| D365 Basics, UAT | `d365Basics`, `d365Uat` | To add |
| Glossary | `glossary` | Verify |
| Practise safely | Site copy | Ready |
| Self-check (5 questions) | Facts on the site | Ready |

## Atlas Training Hub (sheet 03)

| Section | Content source | Status |
| --- | --- | --- |
| The shelf, the library, business areas | `pgs`, `areas`, `people` | Ready |
| Collections | `collections`, folder links | Verify counts and the Quick Reference, Recordings and Simulations folder links |
| AVA prompt library | Written for the site, labelled as examples | Example: the AVA owner checks they get good answers |
| Suggest a guide | `suggestionForm` | To add (hidden until set) |

## Atlas Support Hub (sheet 04)

| Section | Content source | Status |
| --- | --- | --- |
| Triage (6 routes) | Site copy; routes to the registry | Ready |
| Ask AVA | Approved AVA copy from the Training Hub; the conversation is labelled Example | Verify AVA still cites "the guide, topic and pages" |
| Before you raise a request | Site copy | Ready |
| FAQs | `faqs` | Verify; area FAQs to add |
| Who to ask | `people`, rollout contacts | Verify names |
| Access | Site copy | Verify who processes the user maintenance form |
| P2P Cost Centre Approvers, P2P Super Users | — | Left out until the data is ready |

## Atlas News (sheet 05)

| Section | Content source | Status |
| --- | --- | --- |
| Dispatch stack, activity strip, timeline, archive | `posts`, `postKinds` | Verify the summaries and the posts marked `verify` |
| Right now (outages) | `notices` | Ready; add notices as outages are planned |
| Stay in the loop | `teamsChannel` | To add (hidden until set) |

## About Atlas (sheet 06)

| Section | Content source | Status |
| --- | --- | --- |
| Hero and tagline | Approved tagline from the Atlas Program banner | Ready |
| Program orbit, people directory | `people`, `groups` | Verify names; titles to add once confirmed |
| Atlas in numbers | Worked out from the data | Ready once `countries` is verified |
| The journey so far | `milestones` | Mark Dunham endorses |
| What changes for you, how the program is run | Site copy, `groups` | Ready |
| Kudos | Decorative thank-you chips, no names | Ready |
