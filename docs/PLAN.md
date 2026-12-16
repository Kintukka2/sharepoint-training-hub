# Atlas Training Hub: plan

Draft 0.1 · 23 Oct 2026 · Homepage prototype: [`prototype/home.html`](../prototype/home.html) · [live preview](https://claude.ai/artifact/JaF5CzfGopBHiwbvLhaFMm)

The Atlas Training Hub is the one place a WiseTech Global employee goes to learn and carry out a Dynamics 365 process correctly. It holds four mandatory resource types (procedure guides, quick reference guides, recordings and templates), organized by process area and by role, and it tells people when a process changes.

This plan covers what the site contains, how it is organized, how each part is built in SharePoint, and how the content stays current. The homepage prototype shows the design. Everything in it (names, codes, dates, counts) is sample content until the current-state inventory replaces it.

---

## 1. Outcomes

| Outcome | How we measure it |
| --- | --- |
| People find the right resource for a task in under a minute | Search click-through rate; searches with no result (PnP Modern Search and Microsoft Search insights) |
| Fewer "how do I…" support requests | D365 support requests tagged *how-to*, before and after launch |
| Content is trustworthy | Share of resources reviewed inside their review window (target 95%) |
| New users are productive faster | Completion of D365 Fundamentals and of the role path within 30 days of access |
| Changes reach the people they affect | Change-notice views and acknowledgment rate for mandatory notices |

## 2. Audiences

| Audience | What they come for | What the hub gives them |
| --- | --- | --- |
| Everyday D365 users (AP, AR, GL, procurement, expenses) | The steps for the task in front of them, right now | Search, procedure guides, QRGs, templates |
| New starters | Access, the basics, then their role | *Get set up in four steps*, D365 Fundamentals, role learning paths |
| Approvers and managers | Approve correctly and on time | Approver path, workflow QRG, change notices |
| Process owners (SMEs) | Publish and maintain their area's content | Authoring standards, review reminders, suggestion queue |
| D365 Training team | Run sessions, track mandatory training, keep content current | Training calendar, mandatory list, analytics, change notices |

## 3. Resource types

The four mandatory types are first-class. Each has a code prefix, a color in the design and its own metadata.

| Type | Code | Color | What it is | File | Type-specific metadata |
| --- | --- | --- | --- | --- | --- |
| Procedure guide | `PG` | Sky `#A7CFF8` | Step-by-step instructions for one task, a screenshot per step, the exact D365 menu path | Word → PDF (phase 1), SharePoint page (pilot) | Menu path, step count, security role, prerequisites |
| Quick reference guide | `QRG` | Violet `#B7B3FF` | One or two pages: statuses, codes, shortcuts, calendars | PDF | Page count |
| Recording | `REC` | Peach `#FFBF98` | Narrated walkthrough or session recap, chaptered to match the PG steps | MP4 in the library (plays in Stream) | Duration, chapters, transcript |
| Template | `TPL` | Mint `#C6FFD1` | The current upload template for D365, with a column guide on its first sheet | .xlsx | Data entity, import method, tested-in-D365 date, paired PG |

Supporting types: **change notice** (news post), **learning path** (list), **training session** (event), **FAQ** and **glossary term** (lists).

**Guide numbers** follow the existing D365 Procedure Guides library on the WTG - Atlas site: each business area owns a number range, and the file is named `<number>-<title> PG.pdf`, for example `301-Vendor Invoices PG.pdf`. The number never changes when the title does, so links, search and conversations stay stable. QRGs, recordings and templates take the number of the procedure guide they support.

| Range | Business area | Business Process Owner |
| --- | --- | --- |
| 100s | Acquire to Retire (A2R) | Sarah Ge, Joe Turner |
| 200s | Order to Cash (O2C) | Christopher Clarke |
| 300–302 | Procure to Pay (P2P) | Ghada Boulos |
| 303–305 | Procurement | Wayne Louys, Ghada Boulos |
| 398–399 | RCTI | Christopher Clarke, Ghada Boulos |
| 400s | Record to Report (R2R) | Sarah Ge, Joe Turner |
| 500s | Tax | Gareth Kirkby, Eric Yuen |

Business areas and owners come from the library's Business Area and BPO columns (October 2026). On the homepage each area's PG pills take the area's colour from the library, darkened only where the text needs 4.5:1 contrast.

## 4. Site map

```
Atlas Training Hub (Site Pages on the WTG - Atlas site)
├── Home
├── Procedure guides            library view, grouped by process area
├── Quick reference guides      library view
├── Recordings                  video gallery, grouped by process area and series
├── Templates                   template catalogue + "how to use templates safely"
├── Learning paths              one page per role: AP, AR, GL, Requester, Approver
├── What's changed              change notices (news), newest first
├── Training sessions           events calendar, recordings of past sessions
└── Support
    ├── FAQ
    ├── D365 glossary
    ├── Get help                support request, community channel, office hours
    └── Suggest a guide         Microsoft Forms → Suggestions list
Hidden for contributors: Authoring standards · PG/QRG/template masters · Review dashboard
```

> Superseded for the whole Atlas site by [section 14](#14-site-wide-overhaul-the-atlas-site-as-six-html-pages). Kept for the history of the Training Hub design.

Navigation is a mega menu with four groups: **Learn** (the four types), **By process area** (12 links into the pre-filtered library), **Learning paths**, **Support**.

## 5. Homepage, section by section

| # | Section | Its job | SharePoint build | Phase |
| --- | --- | --- | --- | --- |
| 1 | Hero: greeting, search, popular tasks | Get people from "I need to…" to a result in one step | SPFx *Hub hero*; fallback: native Hero + Search box | 1 (fallback), 2 (SPFx) |
| 1b | Resume card | Return people to the exact step they left | SPFx, reads the viewer's last-opened PG | 2 |
| 2 | Four resource types | Make the mandatory formats unmissable | Native Quick links, Button layout, custom icons | 1 |
| 2b | Project status | Show what is live on D365 and, in general terms, what comes next | The HTML page: confirmed status in the `PROJECT STATUS` markup, endorsed by Mark Dunham with Sehgal's sign-off for rollout communications | 1 |
| 3 | Action required | Make mandatory items and deadlines visible above the fold; hidden when nothing is due | Native List web part on *Mandatory Training*, filtered to [Me]; later Viva Learning assignments | 1 |
| 4 | Process areas | Browse by the part of D365 people work in | Native Quick links, Grid; each link opens the library pre-filtered | 1 |
| 5 | Training library explorer | Filter every resource by type, area and keyword | PnP Modern Search: verticals (tabs), box, filters, results with a custom layout | 1 |
| 6 | Learning paths by role | Show the right order to learn a role | Phase 1: Highlighted content filtered by Role. Phase 2: SPFx path web part with personal progress | 1 → 2 |
| 7 | Live sessions | Fill office hours and refreshers | Native Events web part on *Training Sessions* | 1 |
| 8 | Templates band | Stop people reusing stale templates | Native section (Strong background) + Text + Highlighted content filtered to the Template content type | 1 |
| 9 | What's changed | Tell people when a process changes and what was updated | Native News web part filtered to the *Change notice* category | 1 |
| 10 | New to D365? | Give new starters a four-step start | Native Text + Quick links | 1 |
| 11 | FAQ and Still stuck? | Answer the top questions; route the rest | Native Collapsible sections; Quick links; Microsoft Forms web part | 1 |
| 12 | Footer | Ownership, contributor links | Native site footer (Extended) | 1 |

Open the prototype and switch on **Build notes** (bottom-right) to see these annotations on the page itself.

## 6. Content model

### Training Library (one document library, four content types)

One library with shared site columns gives one search index, one set of filters and one review process. Content types separate the four formats.

| Column | Type | Applies to | Notes |
| --- | --- | --- | --- |
| Title | Text | All | Task-first wording: "Process a vendor invoice" |
| Document code | Text, unique, indexed | All | `PG-AP-014` |
| Process area | Managed metadata (*D365 Process Areas*) | All | Drives filters and navigation |
| Roles | Managed metadata, multi (*D365 Roles*) | All | Drives learning paths and "for your role" views |
| Process owner | Person | All | Accountable SME |
| Status | Choice: Current · Under review · Retired | All | Retired items leave search results |
| Last reviewed | Date | All | Shown on every card |
| Next review due | Calculated: Last reviewed + 180 days | All | Feeds the review dashboard |
| Related resources | Lookup to this library, multi | All | Powers "With it" links |
| Keywords | Text, multi-line | All | Synonyms people search with ("bill", "supplier") |
| D365 menu path | Text | PG | `Accounts payable › Invoices › Pending vendor invoices` |
| Steps | Number | PG | |
| Security role | Text | PG | Who can see the menus in the guide |
| Pages | Number | QRG | |
| Duration | Text | Recording | `18:42` |
| Chapters | Text, multi-line | Recording | One line per chapter, matched to PG steps |
| Data entity | Text | Template | `Vendors V2` |
| Import method | Choice: Data management · Open in Excel · Journal import | Template | |
| Tested in D365 on | Date | Template | Shown on every template card |
| Paired guide | Lookup | Template | The PG that explains the import |

Versioning: major versions on, content approval on, version shown in the file name and on page 1 of every PG.

### Search schema for PnP Modern Search

Map the crawled properties to refinable managed properties (site-collection search schema):

| Managed property | Column |
| --- | --- |
| `RefinableString00` | Process area |
| `RefinableString01` | Resource type (content type) |
| `RefinableString02` | Roles |
| `RefinableString03` | Document code |
| `RefinableString04` | Status |
| `RefinableDate00` | Last reviewed |

### Supporting lists

| List | Key columns |
| --- | --- |
| Learning Paths | Role, Order, Resource (lookup), Estimated minutes |
| Mandatory Training | Title, Assigned to (person or group), Due date, Resource, Status |
| Training Sessions | Events list: date, time zone, Teams link, presenter, process area |
| Suggestions | Details, Related resource, Process area, Status, Owner, Response date |
| FAQ | Question, Answer, Category, Order |
| Glossary | Term, Definition, Process area |

## 7. SharePoint build approach

**Site.** Communication site (full-width sections, site footer, Extended header), associated with the relevant hub.

**Branding.** Org theme in SharePoint Brand Center from the WiseTech Global Design System: WiseTech Blue `#1D1765` as the theme primary, Cobalt `#371EE1` for actions, Midnight `#141E30` and Sky `#A7CFF8` for section backgrounds. DM Sans and DM Mono uploaded as a Brand Center font package. Section backgrounds use the theme's Neutral, Soft and Strong variants.

**Three build tiers**

| Tier | Covers | Needs |
| --- | --- | --- |
| Native web parts | Quick links, Highlighted content, News, Events, List, Text, Collapsible sections, Forms, footer | Site owner rights |
| PnP Modern Search (open-source SPFx) | Library explorer: tabs, filters, keyword box, custom result layout | App catalog deployment and the search schema mapping above |
| Custom SPFx | Hub hero with resume card, learning-path progress, "for your role" personalization | App catalog, a developer, Microsoft Graph permissions for user profile and activity |

Phase 1 ships with native web parts plus PnP Modern Search. It delivers everything on the homepage except the resume card and personal path progress, which arrive with SPFx in phase 2.

**Homepage as a SharePoint HTML page (chosen route).** SharePoint now accepts uploaded HTML pages in Site Pages (preview October 2026, general availability mid-November to late December 2026). The homepage ships that way: [`sharepoint/atlas-training-hub.html`](../sharepoint/atlas-training-hub.html) is one self-contained file with the brand fonts embedded, every link set from one settings block, and no outside scripts. SharePoint renders it in a sandboxed frame below its own header and navigation, which sets these limits:

| Limit | Effect on the homepage |
| --- | --- |
| No data calls or APIs; browser storage documented as unavailable | No personal content: the greeting by name, resume card, path progress and Action required are removed. Storage is used only as an optional extra (below) |
| Content lives in the file | The library list, learning paths, sessions and change notices are data inside the page; refresh them from the library export, or move sessions and change notices to native Events and News pages |
| Forms cannot submit | Search runs on Enter and the button; suggestions go to a Microsoft Forms link |
| No comments, likes, news promotion, scheduling or co-authoring | Feedback goes through the suggestion form |
| Uploaded HTML does not take the site theme | The page carries the WiseTech Global design itself |

**Browser storage as an optional extra.** A page may try to save small, unimportant state in the browser, such as bookmarks or checklist ticks, but it must work fully without it. Every read and write sits in a try/catch, and the page tells people their changes last only until they leave only when storage turns out to be blocked. The Training Hub bookmarks already work this way (`sharepoint/src/training-hub.html`). The first upload shows whether SharePoint's frame allows storage at all. Either way:

- Saved state lives in one browser on one device: it doesn't follow a person between devices and is lost when browser data is cleared.
- Anything that has to be tracked per person, such as course completion, belongs in the learning platform, which records it and reports to managers. The hub links to it.
- The Getting started checklist for new starters is split by stage (Day 1, Week 1, Month 1), and each item says how to tell it's done (for example, "You're set up when D365 Production opens for you"), so people can see where they're up to without saved ticks.

PnP Modern Search and SPFx remain the route for a live, personalized library later (phase 2).

**Procedure guides as pages.** "Resume at step 3" and deep links to a single step work best when a PG is a SharePoint page with an anchor per step. Phase 1 keeps PGs as Word and PDF for a fast migration. Phase 2 pilots the ten most-viewed PGs as pages and compares completion and feedback.

## 8. Authoring standards

**Procedure guide anatomy**

1. Header block: code, title, version, process owner, last reviewed, who it is for, security role, D365 menu path
2. Before you start: prerequisites and the data you need
3. Numbered steps, one action each, a screenshot with the click target highlighted
4. Check it worked: what the result looks like in D365
5. If something goes wrong: the common errors and what to do
6. Related: the QRG, recording and template that go with it

**QRG.** One or two pages of tables and lists (statuses, codes, shortcuts, calendars). No step-by-step instructions; those live in the PG.

**Recording.** Under 15 minutes where possible, chapters that match PG steps, captions and a transcript, PG code said and shown in the first 10 seconds.

**Template.** First sheet is the column guide (field, required, allowed values, example). Version in the file name and in cell A1. Tested in the D365 training environment before each publish.

**File names.** `<code> <title> v<version>.<ext>`, for example `PG-AP-014 Process a vendor invoice v3.2.pdf`.

**Accessibility.** Alt text on every screenshot, real headings in Word, tagged PDFs, captions on every recording.

## 9. Governance

| Activity | Rule |
| --- | --- |
| Ownership | Each process area has a named process owner; the D365 Training team owns the site |
| Review cycle | PGs and QRGs every six months; templates whenever the data entity or process changes |
| D365 service updates | Each service update triggers a check of affected areas and a change notice where behavior changed |
| Publishing | Draft → SME review → Training review → Publish (content approval on the library) |
| Retirement | Status = Retired hides an item from the hub's search results (query filter on `RefinableString04`); the file moves to the archive library |
| Change notices | Every process change gets a news post tagged *Change notice* that links each updated resource; mandatory ones also create an Action required item |
| Suggestions | Logged in the Suggestions list, routed to the process owner, answered within five business days |
| Reporting | Monthly: top resources, searches with no result, overdue reviews, suggestion turnaround |

## 10. Roadmap

| Phase | Scope |
| --- | --- |
| 0 · Discover (2 weeks) | Inventory the current hub, confirm process areas and roles, test the prototype with 5 to 8 users across roles |
| 1 · Launch (4 to 6 weeks) | Site, theme, Training Library and lists, metadata, migration of current content, homepage on native web parts and PnP Modern Search, mega menu, change notices |
| 2 · Personalize (4 weeks) | SPFx hub hero with resume card, learning-path progress, "for your role" defaults, PG-as-page pilot |
| 3 · Extend | Viva Learning assignments for mandatory training, a SharePoint agent (Copilot) grounded on the Training Library that answers with citations to PGs, links into the hub from inside D365 |

## 11. What the current-state inventory needs to answer

Send these and the prototype's sample content gets replaced with the real thing:

- [x] Current pages: Atlas home, Atlas Training Hub, D365 User Support Hub (from screenshots, 23 Oct 2026)
- [ ] Every current page, its purpose and its owner
- [x] D365 Procedure Guides: 33 guides with business area and BPO, including 305 RLPO, 450 Financial Reporting and 500 Tax (from screenshots)
- [x] Links: D365 Templates folder, FAQs page, D365 User Support Hub, D365 support form
- [x] D365 Production for "Complete it with confidence" (UAT taken off: not everyone has access)
- [ ] Folder or page locations for Briefing Sessions, Training Recordings and QRGs
- [x] Confirmed project status: five countries live on D365, from the Atlas Program update of 26 October 2026 (replaces the sample timeline)
- [ ] An export of the current libraries: title, type, process area, owner, last modified, file type
- [ ] The current navigation
- [ ] Usage: most-viewed pages and documents, top search terms
- [ ] The list of templates with their data entities and import methods
- [ ] The D365 apps in scope (Finance and Operations only, or Customer Engagement as well) and the role list
- [ ] Known pain points and feedback from users
- [ ] Platform constraints: Brand Center access, app catalog deployment (SPFx, PnP Modern Search), search schema mapping

## 12. Decisions to make

| Decision | Recommendation |
| --- | --- |
| One library or one per type | One library with four content types |
| PG format | Word → PDF at launch; pilot PG-as-page for the top ten |
| Personalization (resume card, path progress) | Build in phase 2 once the library and metadata are stable |
| Mandatory training tracking | Mandatory Training list at launch; Viva Learning if licensed |
| Library explorer | PnP Modern Search |

## 13. Next enhancements (Training Hub overhaul meeting, 26 October 2026)

Mark and Ken endorsed the direction and design. These items came out of the meeting for the next rounds:

- [x] **Find your stream.** Start here step 1 is "Find your business area" and links to the business areas, and the three steps follow the page (business areas, procedure guides, D365 environments). The role-based learning paths are gone: without well-defined roles they repeated the business areas. Role-based discovery stays parked until business roles, D365 security roles and the role names in the guides line up.
- [ ] **AVA.** Add a "What is AVA?" entry point that explains what AVA does and how to use it, with a short introductory video (about 30 seconds) and an install button. A banner or box, possibly with a pop-up explanation; the layout is still a proposal. Point people to AVA in place of the Financial Dimension decision support tool, which is likely obsolete. Done on the hub: a "Need guidance in D365?" card in the hero and an AVA section above Support, with what AVA helps with, her specialist agents and an Install AVA in Teams button. Still to come: the short introductory video.
- [ ] **What's New.** A section that highlights newly published and updated guides, documents, recordings and templates, for example the new fixed-assets procedure guide. Placement (a banner near the top or a section further down), update frequency and who maintains it are still to be decided.
- [x] **Support at the top.** "Something not working in D365? Submit a support request" sits above Start here, visible without scrolling on desktop and phone. The FAQs, support pages and the BPO list stay in Support further down; bringing them closer is still open.
- [ ] **Recordings.** Bring useful recordings together from the briefing-session folders and elsewhere, older and newer sessions, with categories or filters (still to be settled). Remove the outdated briefing-session navigation: that material covers only Australia, New Zealand and the UK. The roadmap's "Begin with context" step now points to the Atlas Program home page instead of the Briefing Sessions.
- [ ] **Templates.** Bring in Robie's template work, so people download the current template here instead of from email or Teams. The templates band made way for the New to D365 roadmap, since templates serve a small group; templates stay one click away from the resource cards and the footer.
- [ ] **Branding.** Check fonts and colours, and add the remaining logos, backgrounds and WiseTech branding elements. The Atlas Program banner is the first of these.
- [ ] **Project status follow-ups.** Add countries and dates to What's next once they're confirmed and approved. Each live country now opens its details and a pop-up of its D365 legal entities (Mark asked about linking to the live entities): confirm the Australian list, which comes from a February 2026 Teams message rather than a go-live notice, and get Mark's endorsement before publishing.
- [ ] **Later: skills.** Ken suggested making approved "skills" available alongside the templates. Not yet defined.

Publication gates: Ken's further review rounds, Mark's endorsement of the project status content, and Sehgal's sign-off for rollout communications. Dan estimated publication within 24 hours of approval. Keep existing procedure guide links, folders and pages working throughout: people have bookmarked them. More detailed workstream communication (for example, timings of individual receipting activities) doesn't belong on the landing page and needs its own channel.

## 14. Site-wide overhaul: the Atlas site as six HTML pages

Agreed 15 December 2026, after the current-state audit of the Atlas site (same date). The polished Training Hub would sit awkwardly inside an outdated site with stale pages and broken links, so the whole end-user side of the site is rebuilt from scratch as SharePoint HTML pages, using the Training Hub's components and the WiseTech Global Design System. Nothing on the current pages is kept as is.

### Why the current site breaks

The audit found five confirmed 404s, links into the leftover Staging copy, a news blog whose image and "Click here" links go to different posts, and folders no page links to (Quick Reference Guides, Templates, Recordings, Simulations). They share one cause: the same URL was typed by hand in several places and drifted. The rebuild removes that cause.

- **One shared shell.** Every page uses the same header, navigation, footer and support call to action, generated by `tools/build.py`.
- **One link registry.** Every URL lives once in a shared list that all pages read. A link fixed there is fixed everywhere, and the build fails if a page uses a link the registry doesn't have.
- **A short top navigation.** The SharePoint site navigation lists the six end-user pages and nothing else.

### The six pages

Five pages reuse an existing URL, because people have bookmarked them. A page's title and its URL are separate in SharePoint, so a page can be renamed and keep its address.

| Page title | URL (under `/sites/Atlas/SitePages/`) | Replaces | What it holds |
| --- | --- | --- | --- |
| Atlas Program Home | `Atlas-Program-Home.aspx`, also the site homepage (`/sites/Atlas`) | Atlas-Program-Home, its news carousel | Atlas in one sentence and three doors (*Something's broken*, *Find a guide*, *I'm new here*), a search across guides, FAQs, people and pages, a notice banner for outages and change freezes that hides itself after its end date, What's new (latest posts and new or updated guides), Project status (confirmed information only), and a strip of business process owners |
| Atlas Training Hub | `Atlas-Training-Hub.aspx` | Atlas-Training-Hub and the current Training Hub POC | The library: one filterable list of procedure guides, quick reference guides, templates and recordings, with business area tabs that follow the PG numbering (200s O2C, 300s P2P, 400s R2R, 500 Tax, 900s Leasing and Capital Development), and the Prompt Library as a section. Links point at the real *D365 Quick Reference Guides* folder; Training Recordings and the empty D365 Recordings folder merge; the Briefing Sessions tiles go |
| Atlas Support Hub | `Atlas-D365-Support-Hub.aspx` | Atlas D365 Support Hub, Frequently Asked Questions, the Decision Support Tool | A "What do you need?" picker (something broken: support form; access change: User Maintenance form; how do I: guide or AVA; who decides: business process owner), a "before you raise a ticket" checklist, the FAQs searchable and tabbed by area and rewritten in the present tense, and the AVA section. Cost Centre Approvers and Super Users become searchable tables once their data is ready; there are no "Coming soon" buttons |
| Atlas News | `Communication-Hub.aspx` | Communication Hub, News Blog, Archived News, the duplicate News Posts | A timeline filtered by type (Outages, Process changes, Go-lives, Releases), an upcoming outages strip, and the archive grouped by period, with the UK pilot posts included. Each entry has one link |
| About Atlas | `What-is-Atlas.aspx` | What is Atlas?, the People sections of the home page, Business-Process-Owners, Project-Atlas | The program story as a timeline of confirmed milestones, the people (sponsors, leadership and business process owners, filterable by area, each with what they own and a Teams chat link), Achievements, and Kudos as a section |
| Getting started | `Atlas-Getting-Started.aspx` (new) | The New to D365 roadmap on the Training Hub POC, Training/Home, Training/Hypercare-support | The new-starter page, kept small: a stepper in three stages (get access, learn the basics, do your job), the top three guides for each business area, short video cards, glossary flip cards, practice exercises in UAT using the D365 Simulations folder, a five-question self-check scored on the page, and who to ask. Its own URL lets managers paste it into onboarding emails. The checklist follows the storage rule in section 7 |

The Training Hub POC isn't wasted: its sections spread across the new pages. Project status moves to Home, AVA and the FAQs to the Support Hub, the roadmap to Getting started, and Achievements to About Atlas.

### Old URLs that become pointers

Each of these becomes a one-line "This page has moved" page that links to its new home, so bookmarks and links in old emails keep working:

| Old page | Points to |
| --- | --- |
| `Frequently-Asked-Questions.aspx` | Atlas Support Hub, FAQ section |
| `Communication-News.aspx`, `Communication-Archive.aspx` | Atlas News |
| `Business-Process-Owners.aspx`, `Project-Atlas.aspx` | About Atlas |

Home and FAQ links use `Atlas-Program-Home.aspx#business-process-owners`. Whether a jump link on the outer SharePoint page reaches into the HTML page's sandboxed frame is untested: check it on the first Home upload. If it doesn't, the business process owners strip sits near the top of Home, so people arriving from an old link still land beside it.

### Publishing on an existing URL

Uploading an HTML file to Site Pages creates a new `.html` address (the audit found our POC upload as a stray `atlas-training-hub.html`), so it doesn't replace an existing page. To reuse a URL:

1. Rename the old page's file to `…-legacy.aspx`. This frees the address and keeps its version history.
2. Create the new page with **+ New → HTML page → Upload an HTML file**, using exactly the old file name. Opening that screen needs a Microsoft 365 Copilot licence.
3. Publish, and check the address matches the old one.

Try this first on `What-is-Atlas.aspx`, the least-visited page, before the Training Hub and the Support Hub.

### What goes

- **Pages:** the whole Staging folder (about 17 pages), Project-Atlas once its pointer is in place, the legacy Training and Trainers pages, the 16 duplicate News Posts, and the stray `.html` files.
- **Libraries:** the seven empty ones (Events, General, Form Templates, Style Library, Temp, UK UAT, AppZen), once confirmed unused.
- **Navigation items:** Recycle Bin, DevOps, InfoVerse and every program team library.

### The program team area moves out

Program Documents (11,729 items), the vendor libraries (Avantiico, DoCentric, EFTSure, AppZen), Security, DevOps, InfoVerse, UK UAT and the Trainers resources leave the end-user pages and navigation, for their own site or a permission-restricted area. An HTML page shows every link to everyone who opens it, so confidential destinations never appear on an end-user page.

### Content checks before publishing

- Project status and rollout content keep the existing gates: Mark Dunham endorses project status content and Sehgal signs off rollout communications.
- Verify names against the staff directory: the audit spells "Mark Durham" and "Gareth Kirby", while this repository has Mark Dunham and `gareth-kirkby.jpg`.
- Fix the FAQ typos the audit found (TM1, Withholding, Maintenance) during the rewrite.

### Decisions to make

| Decision | Recommendation |
| --- | --- |
| How comms posts are written | The comms team keeps writing native SharePoint news posts, and Atlas News lists them from the link registry. HTML pages can't fetch, so each new post needs a one-line registry entry and a rebuild |
| Where the program team area goes | Its own private site |
| Who keeps What's new current, and how often | To decide |
| Cost Centre Approvers and Super Users | Publish as tables if the data is ready; otherwise leave them out |
| Videos on Getting started | Host in Stream and open in a new tab; test embedding inside the frame before relying on it |

### Build order

1. Shared shell and link registry in `tools/build.py`
2. About Atlas on `What-is-Atlas.aspx`, to prove the publishing sequence
3. Atlas Program Home
4. Atlas Support Hub
5. Getting started
6. Atlas News
7. Atlas Training Hub, trimmed to the library

## Appendix: design system usage

The prototype is built on the **WiseTech Global Design System** (organization default): DM Sans for all text, DM Mono for codes, metadata and eyebrows, one 10px radius, hairline borders and no shadows, Cobalt for actions and links, WiseTech Blue and Midnight for brand surfaces, and line icons in WiseTech Blue on secondary-color tiles.

Hub-specific choices:

- **Resource type colors** are fixed across the site: PG Sky, QRG Violet, Recording Peach, Template Mint. They appear on icon tiles and link chips, so a type reads the same everywhere. PG number pills are the exception: they carry their business area's colour from the D365 Procedure Guides library.
- **No word alone on the last line.** No description or title ends with a single word on its own line, at any width. The page uses `text-wrap: pretty` and a script that joins the last two words with a no-break space.
- **Hover lift without shadow.** The four resource cards rise 4px and their border darkens on hover, with no shadow, and stay still for people who reduce motion.
- **Codes and menu paths are set in DM Mono** because they are system strings people match against D365.
- **Icons to add to the verified set:** `file-text` (QRG), `video` (recording), `file-sheet` (template), `arrow-right`, `chevron-right`, `chevron-down`, `download`, `play`, `help`, `star`, `share`, `pencil`. The prototype draws them at 24px with a 1.5 stroke to match.
