# sharepoint-training-hub

Planning and design for the **Atlas Training Hub**, WiseTech Global's SharePoint site for Dynamics 365 procedure guides (PGs), quick reference guides (QRGs), recordings and templates.

Live preview of the homepage: https://claude.ai/artifact/JaF5CzfGopBHiwbvLhaFMm (private; share it from the page's Share menu)

| Path | What it is |
| --- | --- |
| [`sharepoint/site/`](sharepoint/site) | **The Atlas site to upload:** the six-page rebuild of the whole Atlas SharePoint site (Home, Getting started, Training Hub, Support Hub, News, About) and five "this page has moved" pointers, one self-contained file each. Open `Atlas-Program-Home.html` from disk to click through the whole site |
| [`sharepoint/site-src/`](sharepoint/site-src) | Their sources. Shared parts (styles, header, footer, runtime, content data, link registry, the rollout globe) are in `_shared/` |
| [`docs/site/`](docs/site) | The Atlas site's design guide, link, content and migration registers, publishing runbook and QA checklist. Start with [`docs/site/README.md`](docs/site/README.md) |
| [`tools/check-layout.mjs`](tools/check-layout.mjs) | Checks the built site pages for lone words and sideways scrolling at ten widths from 360 to 1440px |
| [`sharepoint/atlas-training-hub.html`](sharepoint/atlas-training-hub.html) | **The file to upload.** The homepage as a SharePoint HTML page, with fonts embedded. Built from the source below |
| [`sharepoint/src/atlas-training-hub.html`](sharepoint/src/atlas-training-hub.html) | The page source to edit: styles, content data and the settings block |
| [`sharepoint/fonts/`](sharepoint/fonts) | DM Sans and DM Mono (WiseTech Global brand typefaces), Latin subset, WOFF2 |
| [`sharepoint/training-hub.html`](sharepoint/training-hub.html) | **The Training Hub homepage to upload.** The Training Hub mockup with new quick links and a Project Timeline. Fonts and photos embedded. See [Training Hub homepage](#training-hub-homepage) |
| [`sharepoint/src/training-hub.html`](sharepoint/src/training-hub.html) | Its source: styles, content and the settings block |
| [`sharepoint/images/`](sharepoint/images) | The Atlas Program banner (`atlas-program-banner.svg`) for the Atlas Training Hub, and photos for the Training Hub homepage (from Unsplash, standing in for your own photography) |
| [`tools/build.py`](tools/build.py) | Embeds the fonts and photos and writes the upload files, one per page in `sharepoint/src` |
| [`docs/PLAN.md`](docs/PLAN.md) | The plan: outcomes, audiences, resource types, site map, homepage sections, content model, SharePoint build approach, governance, roadmap and open decisions |
| [`prototype/home.html`](prototype/home.html) | The original concept prototype, with the Build notes overlay that maps each section to a SharePoint web part |
| [`brag-output/`](brag-output) | The hub's launch video (`brag.mp4`), its storyboard and voiceover script, and the editable HyperFrames project it's rendered from. See [`brag-output/README.md`](brag-output/README.md) |

## Put the homepage on SharePoint

1. The **SETTINGS** block at the top of the script in `sharepoint/src/atlas-training-hub.html` already points at the WTG - Atlas site (`https://wisetechglobal.sharepoint.com/sites/Atlas`): the Atlas home page, the Business Process Owners list on Atlas Program Home, the D365 User Support Hub, the FAQs page, the D365 Procedure Guides and D365 Templates folders, each guide's PDF, the D365 support form (Microsoft Forms) and the two D365 environments, UAT (`uatEnvironment`) and Production (`productionEnvironment`), and AVA's Microsoft Teams app (`ava`). The support form, the environments and AVA open in a new tab. `mailSubject` sets the subject line of the email links to the rollout contacts ("Atlas Program Inquiry:"). Still to set:
   - `recordings` and `quickReference`: their folder or page paths (they open the Training library until then)
   - `d365Basics`: the full URL of the D365 Basics course behind the roadmap's **Start D365 Basics** button
   - `communications`, `promptLibrary`, `achievements` and `kudos`: the paths of the four **More from Atlas** pages, still in development. Until each is set, its card does nothing
2. Build the upload file:
   ```sh
   python3 tools/build.py
   ```
   For a quick change you can also edit the same SETTINGS block directly in `sharepoint/atlas-training-hub.html`.
3. In SharePoint, go to **Site Pages → Upload → Files**, choose `atlas-training-hub.html`, then open it and select **Publish**. (**+ New → HTML page → Upload an HTML file** works too, but opening that screen needs a Microsoft 365 Copilot license.)
4. Check on the first upload:
   - Fonts show as DM Sans and DM Mono
   - Links open the whole page, not just the frame. If they do nothing, set `linkTarget` to `"_blank"`
   - The support form, D365 Production and AVA links open in a new tab. If SharePoint blocks one, a site owner adds its domain (`forms.cloud.microsoft`, `wtg.operations.dynamics.com`, `teams.microsoft.com`) to **Site settings → HTML Field Security**
   - **Make homepage** is offered for the page in Site Pages
   - The page reads well in the SharePoint mobile app

The content lives in the CONTENT block of the script:

| Data | What to change |
| --- | --- |
| `AREAS` | Business areas: name, code, icon, Business Process Owners, and `pill`, the colours of the area's PG pills (taken from the D365 Procedure Guides library; keep the text at 4.5:1 contrast or more) |
| `PGS` | One line per procedure guide. Its PDF link is built from the number and title, matching the library's `<number>-<title> PG.pdf` file names |

### Business Process Owner photos

Each BPO shows beside their name on the business area cards and in the procedure guide finder: their photo, or their initials until a photo is added. The page can't read the BPO column in the D365 Procedure Guides library, because SharePoint's HTML pages can't call its APIs or load pictures from outside the page. So the photos go into the page when it's built:

1. Get each photo while signed in to SharePoint: open `https://wisetechglobal.sharepoint.com/_layouts/15/userphoto.aspx?size=M&accountname=<their email>` and save the image.
2. Crop it square to head and shoulders, about 96 px, and save it as `sharepoint/images/bpo/<first-last>.jpg`, named like the person in `AREAS`, for example `sarah-ge.jpg` or `christopher-clarke.jpg`. PNG works too. If SharePoint gives you a round photo, crop inside the circle so no corners show.
3. Run `python3 tools/build.py` and upload the page again. When someone changes their photo or a BPO changes, replace the file and rebuild.

Six BPOs have photos. Wayne Louys has no profile photo in SharePoint yet, so his initials show until he adds one.

**Keep this repository private** while it holds photos: they're built into the page and committed with it.

### Project status

The **Project status** section sits in the page markup, after the banner: search the source for `PROJECT STATUS`. It has two panels:

- **Live now:** the overview in the markup, then a button for each country live on D365. The buttons and each country's details come from `COUNTRIES` in the script: name, go-live date (or the text to show instead), a short description, and its D365 legal entities with their CargoWise One codes. Selecting a country shows its details, and its legal entities open in a pop-up. Add a country as one more entry; the count follows the list.
  The Australian legal entities come from Wilson Yan's Teams message of 11 February 2026, less the two Containerchain entities, not from a go-live notice: **confirm them before publishing**.
- **What's next:** acceleration mode, and that plans for the next rollouts are still being finalised.

Every D365 user sees this section, so it holds confirmed information only. It leaves out program-level updates, open issues, decisions still to be made, and unconfirmed countries or dates. Before publishing a change to it, Mark Dunham endorses the content and rollout communications need Sehgal's sign-off. Add countries and dates to What's next only once they're confirmed and approved, and update the "Updated" date with every change.

### Design rules

- **Start here follows the page.** Its three steps link to the sections below in page order: 1 Find your business area (Business areas), 2 Learn the steps (Procedure guides), 3 Complete it with confidence (the D365 Production card). There is no UAT card, because not everyone has UAT access. Keep the steps and the sections in the same order if either changes.
- **Section backgrounds alternate.** From Project status down, the sections alternate grey (`band section`) and white: Project status, Business areas, Procedure guides, In the system, New to D365, More from Atlas, AVA, Support. The navy roadmap and AVA cards sit on grey bands, and Support stays white above the navy footer. Keep the alternation when a section is added, moved or removed.
- **No word alone on a line.** No line of a description or title may hold a single word, at any screen width. `text-wrap: pretty` and the script's `keepLastWordsTogether()` (which joins the last two words with a no-break space) keep the last line full. The layout keeps titles on one line where they would otherwise strand a word: the resource cards go two per row below 1181px and one per row up to 600px, and the business areas one per row up to 480px. Add new description elements to the `PROSE` list, and check new copy at desktop and phone widths.
- WiseTech Global Design System: DM Sans and DM Mono, a radius of 10px or less, hairline borders, no shadows. The resource cards lift 4px on hover without a shadow, and stay still for people who reduce motion.
- The Popular row stays on one line: chips that don't fit the width are hidden.
- **AVA** (Atlas Virtual Assistant) has a card in the hero ("Need guidance in D365?") and a navy band above Support: what AVA helps with, her specialist agents (FIN, MAP, TAM, WIA) and an Install AVA in Teams button. Its wording follows AVA's V2 launch communication (May 2026); keep it to what users see, and leave out anything about AVA's set-up, costs or licensing. AVA's portrait comes from her character profile (October 2026) in the AVA repo: `sharepoint/images/ava-portrait.jpg` beside the heading and a head-and-shoulders crop, `ava-face.jpg`, on the hero card.
- **More from Atlas** is a bento grid, after Magic UI's Bento Grid: Prompt Library and Communications, then Kudos and Achievements. Each card is a single link with a moving decoration: prompts arrive one by one, past announcements drift past, shout-outs rise up the card, and in Achievements a beam runs from WiseTech Global through Dynamics 365 to each live country, which lights up green with a tick as it arrives. Countries show as their two-letter ISO codes: AU, NZ, GB, FI and ZA are live, and the proposed Wave 2 countries (AE, AT, DE, DK, IE, IL, NL, PL and PT) sit beside them under a Wave 2 label, dashed and unlit, with no beam. With a mouse, the decoration sits behind the text, which rises on hover as the call to action slides in. On touch screens and in windows up to 600px wide, the decoration takes its own band at the top and the call to action always shows below the text; every card stays the height of the tallest. For people who reduce motion, the decorations stay still (every country shown lit). Achievements follows the Project status rules: it is endorsed before it is published, Wave 2 countries included.
- The Dynamics 365 icon comes from Microsoft's official icon set (learn.microsoft.com/dynamics365/get-started/icons), which permits it in training materials. Keep it unaltered and uncropped, with its name beside it: below a 608px card, the graphic switches to a compact version rather than crop it.
- **The D365 Production card is a small Dynamics 365 window**, so it stands out as the way into the live system: the app's navy bar (`#002050`) with the app launcher and "Finance and Operations", then one row with the Dynamics 365 icon, "D365 Production", its address and an Open button in Microsoft's Fluent blue (`#0f6cbd`), and the live-system warning in amber across the foot. The address comes from `CONFIG.external.productionEnvironment`, so it always matches the link. The whole card is one link, and below a 380px card the button takes its own row.
- **Procedure guide tabs show the area codes** (A2R, O2C, P2P, R2R). Procurement, RCTI and Tax have no separate code, so they show their names, as on the area cards. On phones, and if the row ever runs out of room, Procurement shortens to "Proc.". Each tab's full name is in its tooltip and screen reader label.
- The hero's background is an animated grid, after Magic UI's Animated Grid Pattern: squares fade in and out at random cells (30 at a time, at most 10% opacity). The "Atlas Training Hub" eyebrow is kinetic, after Magic UI's Kinetic Text: the letter under the pointer thickens and its neighbours less so. Both are written in plain script and CSS, since the page can't load React. For people who reduce motion, the grid stays still.
- The Atlas Program banner sits between the resource cards and the project status, in the content width with rounded corners. Where it is at least 541px wide it shows the Atlas mark and the WiseTech Global logo; narrower, it crops to the Atlas mark so the tagline stays readable. To change it, replace `sharepoint/images/atlas-program-banner.svg` and rebuild: the build embeds it in the page.

## Training Hub homepage

`sharepoint/training-hub.html` recreates the Training Hub mockup with two changes:

- **Quick links:** the hero tiles are Support, WiseTech Academy, Procedure Guides, Quick Reference Guides, Communications, D365 Templates, Success Stories and Recordings.
- **Project Timeline replaces Upcoming Training.** It shows a countdown to the next go-live, a roadmap of milestones, events and go-lives with a marker for today, and details for the milestone someone selects. Completed, Up next and Planned come from today's date.

Action Required, Resources for your role, My Training Bookmarks, Feedback and the footer follow the mockup. Live preview: https://claude.ai/artifact/LouimmFEdSB5QB1WApiEKy (private; share it from the page's Share menu)

To put it on SharePoint:

1. In `sharepoint/src/training-hub.html`, fill in the **SETTINGS** block at the top of the script: `siteUrl` (hero search), `linkTarget`, and `feedbackForm`.
2. Run `python3 tools/build.py`.
3. Upload `sharepoint/training-hub.html` to Site Pages and publish it, as in the steps above.

To change the content, search the source for these markers:

| Marker | What to change |
| --- | --- |
| `QUICK LINKS` | The `href` of each of the eight tiles |
| `TIMELINE` | One `<li>` per milestone, oldest first: `data-date` (YYYY-MM-DD), `data-kind` (`milestone`, `event` or `golive`), the title, and the hidden note shown in the detail row |
| `ACTION REQUIRED` | Each item's title, `data-due` date and link |
| `ROLE CARDS` | Four cards per role tab; the photos are set in the `th-card-img` styles |
| `BOOKMARKS` | The default bookmarks |

How the sandbox shapes this page:

- **Greeting:** reads "Hi there, how can I help you today?" because the page can't tell who is viewing. Showing the viewer's name needs an SPFx web part, which an admin has to deploy.
- **Action Required:** lists the same mandatory items for everyone. An item turns pink 7 days before it is due and shows Overdue after.
- **Bookmarks:** anything people add or remove lasts until they leave the page.
- **Feedback:** Submit opens the Microsoft Forms link in `feedbackForm` in a new tab. Use the form's pre-filled link with `FEEDBACK` as the answer, and the typed text carries across.

All milestones, dates and role-card text are sample content.

## What SharePoint HTML pages allow

SharePoint renders the page in a sandboxed frame under its own header and navigation. Scripts must be inside the file, the page cannot fetch data or call APIs, browser storage is documented as unavailable (pages use it only as an optional extra, see `CLAUDE.md`), forms cannot submit, and the HTML file can be up to 10 MB. Comments, likes, news promotion, scheduling, co-authoring and page templates are not available. Source: [Create, upload, edit, and publish HTML pages in SharePoint](https://support.microsoft.com/en-us/sharepoint/create-edit-publish-html-pages).

So the page holds no personal content (no greeting by name, resume card, progress or "action required"), and the guide list is data inside the file: update `PGS` when guides are added or renamed.
