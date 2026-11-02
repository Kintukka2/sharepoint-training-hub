# Hyperframes Composition Brief: Atlas Training Hub

## Objective
Create a narrated launch film for the new Atlas Training Hub that tours the real page and lands one user benefit per beat.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape, 1920x1080, 30 fps
- Duration: 83 s. The user asked for "as long as you need", so this run deliberately exceeds /brag's 15–25 s default; the narration sets the length.

## Source Material
- Project root: `/home/user/sharepoint-training-hub`
- Primary files read: `sharepoint/src/atlas-training-hub.html` (markup, CSS tokens, CONTENT and SETTINGS blocks), `README.md`, `docs/PLAN.md`, `CLAUDE.md`
- Product name: Atlas Training Hub
- Tagline: "Every D365 process. Step by step"
- Captured screens (Playwright, 1440 px wide at 2× scale, reduced motion, BPO photos and names blurred) in `composition/assets/shots/`: `hero`, `hero-empty`, `pillar1-4`, `begin`, `areas`, `library`, `library-vendor`, `library-r2r`, `envs`, `d365card`, `roadmap`, `ava`, `support`
- Atlas Program banner: `composition/assets/atlas-program-banner.svg`
- Copy that must appear verbatim (it is on screen in the captures or rebuilt from them):
  - Every D365 process. Step by step
  - Search by task, guide, or BPO…
  - Vendor invoices / Daily general journal / Bank reconciliation / Month-end accruals / Customer payments
  - Showing 1 of 1 procedure guide for “Vendor invoices” · PG 301 Vendor Invoices · Procure to Pay (P2P)

## Creative Direction
- Tone preset: polished, with app-store feature clarity
- Creative direction: a quiet, premium internal launch film
- Interpretation: long-tailed arrivals, titles dead still once landed, moves of 0.4–0.6 s, page scrolls and match cuts on clicks as the main transitions
- Angle: the camera travels down the real hub as a user would, and each stop shows what that part gives the person using it
- Hook: real Popular task chips drift in, then "Where do you start?"
- Outro: "Every D365 process. Step by step", the Atlas Program banner, "On the WTG - Atlas SharePoint site"
- Avoid: generic SaaS language, abstract filler, shadows, gradients, radius over 10 px, circles for icons, trailing full stops on headings, a single word alone on a line

## Visual Identity
- Background: Midnight `#141e30`; white `#ffffff`; band grey `#f7f8fb`; WiseTech Blue `#1d1765`
- Text: `#0e1726` on light, `#ffffff` on dark, muted `#5d6b82`
- Accent: Cobalt `#371ee1` (light grounds), Sky `#a7cff8` (dark grounds)
- Display and body: DM Sans 400/500/700 (`assets/fonts/`); eyebrows DM Mono 500, uppercase, 0.14em tracking
- References: the hero's slanted grid, the search field and cobalt Search button, hairline cards with radius 10 px

## Storyboard
The storyboard in `brag-output/brag-plan.md` is the creative contract.

1. Hook — 5.9 s — Popular chips, then "Where do you start?"
2. Reveal — 4.7 s — real hero, punch-in on the headline
3. Resource types — 8.7 s — four real cards on the words that name them
4. Search — 7.0 s — type "Vendor invoices", Search, PG 301 result, Open
5. Start here — 6.1 s — three steps highlight, click step 1
6. Business areas — 8.0 s — click Record to Report, R2R list, BPO column framed
7. In the system — 5.9 s — D365 Production card, Open, live-system warning
8. Your roadmap — 9.0 s — three steps on the narrator's words
9. Ask AVA — 11.9 s — portrait and heading, Add to Microsoft Teams, step 3
10. Support — 7.6 s — FAQs, then Still stuck? and the support request
11. End card — 8.2 s — headline, banner, where to find it

## Audio
- Audio role: warm bed under a female narrator with sparse UI accents
- Audio arc: bed opens, ducks under the voice for the tour, rises and fades under the end card
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`, volume lane 0.32 → 0.13 under the voice → 0.30 after the last line → 0 at the end
- Voiceover: 11 clips `assets/vo/l01–l11.wav` (Kokoro `af_heart`, −16 LUFS), each on its own track at its storyboard time
- Music cue guidance: preset `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json`; lock the hero punch-in to the 8.74 s strong cue; afterwards the voice is the clock
- Audio-reactive treatment: none (narrated film; brand rules forbid glow)
- Audio-coupled moments: typing ticks, clicks, soft drops on card and result arrivals, one slide on two scrolls, soft impacts on the reveal and the end card
- SFX: warm, low-to-medium high-frequency-risk files only (per `sfx-analysis.md`); levels 0.35–0.6 so nothing competes with the voice

## Hyperframes Instructions
Follow the current /hyperframes contract (scene files in `compositions/`, one paused timeline per scene, `fromTo` tweens, assets under `assets/`). Run `npx hyperframes check` as the gate before render. Keep rendering local.
