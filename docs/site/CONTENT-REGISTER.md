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
| `areas`, `pgs` (33 procedure guides, file names, area colours) | Home, Getting started, Training, search | The current Training Hub, matching the D365 Procedure Guides library | Training team | Ready |
| `starterGuides` (three guides per area for new starters) | Getting started | A first pick | Each area's BPO | Verify |
| `collections` (item counts) | Training, Home | The 15 Dec 2026 audit | Training team | Verify the counts at publishing |
| `countries` (5 live countries, dates, entity counts) | Home, About, search | The Finland and South Africa go-live post (23 Oct 2026), the Australia go-live post (1 Apr 2026), the NZ and UK pilots | Mark Dunham | Verify Australia's 14 entities: they come from a Teams message, not a go-live notice |
| `whatsNext`, `statusUpdated` | Home | The current Training Hub | Mark Dunham | Ready, re-endorse on change |
| `milestones` | About | Go-live posts and the comms history | Mark Dunham | Verify the June 2025 pilot wording |
| `people` (sponsors, leadership, BPOs) | Home, About, Support, search | The current home page | Program office | Verify: Mark Dunham vs "Mark Durham", what "P2A" means for Tiffany Han (Gareth Kirkby is confirmed by his work email). No titles until confirmed. Add each person's directory object ID and email (`oid`, `mail`) so "Find in the directory" opens their profile card: Sarah Ge, Ghada Boulos, Joe Turner, Christopher Clarke, Eric Yuen and Gareth Kirkby have them so far |
| `posts` (21 posts) | News, Home, search | The audit's News Blog and Archive lists | Comms | Verify: summaries are written from titles only; check the posts marked `verify`; add the Finland and South Africa post's page |
| `notices` | Every page (banner), News | — | Comms | Add one for each planned outage |
| `faqs` (12 general answers) | Support, search | The current Training Hub's support section and the site's own features | Support team | Verify; the area FAQs (P2P 7, O2C 5, R2R 3, Tax 2, P2A 5) are to add, rewritten in the present tense |
| `glossary` (15 terms) | Getting started, search | Written for the site | Training team | Verify the definitions |

## Atlas Program Home (sheet 01)

| Section | Content source | Status |
| --- | --- | --- |
| Hero and search | Site copy; search covers the shared data | Ready |
| Rollout globe | `countries`, `hub`; proposed countries off (`SHOW_PROPOSED = false`) | Ready once `countries` is verified |
| Stats (5 countries, 18 entities, 61 support documents, 200 D365 users) | Countries and entities from `countries`; support documentation is the total of the five `collections` counts; D365 users is `d365Users` | Verify: 200 is a placeholder until the real user count arrives; the collection counts are from the audit |
| Three doors, six sheets | `pages` | Ready |
| What's new | Latest three `posts` | Verify the summaries |
| Project status | `countries`, `whatsNext`, rollout contacts | Mark Dunham endorses |
| AVA band | Approved AVA copy from the Training Hub; the chat is labelled Example | Example |
| Business process owners (`#business-process-owners`) | `people` | Verify names |

## Getting started (sheet 02)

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
