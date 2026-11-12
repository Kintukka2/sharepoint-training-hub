# Handoff: Atlas Training Hub launch video

Written on 12 November 2026, to carry this work into a new chat. Start the new chat by asking it to read this file, `CLAUDE.md` and `brag-output/README.md`.

## The project in one paragraph

This repository holds the **Atlas Training Hub**: SharePoint HTML pages for WiseTech Global's Atlas Program, the move to Dynamics 365. The hub gives D365 users procedure guides (PGs), quick reference guides, recordings and templates. You edit `sharepoint/src/`, run `python3 tools/build.py`, and upload the built files in `sharepoint/`. `CLAUDE.md` holds the working rules: the copy and layout rules, the WiseTech Global Design System, the content rules for Project status, and SharePoint's limits. The live preview of the homepage is https://claude.ai/artifact/JaF5CzfGopBHiwbvLhaFMm.

## The goal of this chat

Make a launch video for the new and improved hub. The ask was to introduce the hub and spotlight its key features, with the focus on what users get from it and what they can find there, using a female AI voiceover. The user set no length limit.

## What was done

| When | What |
| --- | --- |
| 2 Nov 2026 | Built an 83-second narrated launch film with the `/brag` skill and HyperFrames, from real captures of the hub page |
| 2 Nov 2026 | Committed the video, its poster, share copy, plan and editable project to `brag-output/`, in [PR #26](https://github.com/Kintukka2/sharepoint-training-hub/pull/26) |
| 2 Nov 2026 | PR #26 was merged into `main` (merge commit `6bc383f`). Nothing has changed on `main` since |

The hub page itself was not changed.

### The video (`brag-output/brag.mp4`)

- 83 s, 1920 × 1080, 30 fps, H.264 with AAC audio, 11.6 MB
- **Voice:** Kokoro `af_heart` (female, American English), 11 lines, each normalised to −16 LUFS
- **Music:** ende.app "Happy Beats / Business Moves" vol. 12, ducked under the voice (0.13), rising under the end card
- **Sounds:** a few CC0 Kenney UI sounds on the visible clicks, typing and card arrivals
- **Mix:** −13.7 LUFS integrated, −2.7 dBTP true peak, no silent gaps. This was measured, not listened to, so play it once before sharing it
- **Poster:** `brag.jpg` (the hub's hero), also baked in as frame 0 so chat and player previews show it
- **Checks:** `npx hyperframes check` gave 0 errors and 0 warnings. Frames from every scene and every scene change were reviewed

### What the video shows

The camera travels down the real page as a user scrolls it, with one benefit per stop. The scene-by-scene storyboard, the exact narration and its timings are in `brag-output/brag-plan.md`.

1. **Hook:** the hub's Popular tasks, then "Where do you start?"
2. **Reveal:** the real hero, with a punch-in on "Every D365 process. Step by step"
3. **Resource types:** the four cards (PG, QRG, MP4, .xlsx), each landing as it's named
4. **Search:** "Vendor invoices" typed and searched, PG 301 Vendor Invoices returned, Open clicked
5. **Start here:** the three steps light up in turn, then step 1 is clicked
6. **Business areas:** Record to Report clicked, the guide finder filtered to R2R, the BPO column framed
7. **In the system:** the D365 Production card and its live-system warning
8. **Your roadmap:** the three steps light up on the narrator's words
9. **Ask AVA:** Add to Microsoft Teams, then "AVA responds with approved steps"
10. **Support:** the FAQs, then Still stuck? and the support request
11. **End card:** Atlas Training Hub, the headline, the Atlas Program banner, "On the WTG - Atlas SharePoint site"

### Decisions made, and why

- **Business Process Owner photos and names are blurred** in every capture. They're real people, and a video can travel beyond the hub's audience. The narration still says every guide has a named owner. An unblurred internal-only version was offered but not requested.
- **Project status is left out.** `CLAUDE.md` says Mark Dunham endorses status content before it's published, and rollout communications need Sehgal's sign-off.
- **More from Atlas (Prompt Library, Communications, Kudos, Achievements) and the Start D365 Basics button are left out.** Their pages are still in development (their paths in the SETTINGS block are empty), so the video doesn't promise them.
- **Every claim in the narration is the hub's own copy:** the hero subtitle, the resource cards, the FAQs, In the system, the roadmap and AVA's Get started steps.
- **The length goes past /brag's 15–25 s default** because the user asked for "as long as you need".

## Where things are

| Path | What it is |
| --- | --- |
| `brag-output/brag.mp4` | The video |
| `brag-output/brag.jpg` | The poster frame |
| `brag-output/share-copy.txt` | A caption to post with it |
| `brag-output/brag-plan.md` | Angle, storyboard, voiceover script and audio direction |
| `brag-output/composition-brief.md` | The brief the composition was built from |
| `brag-output/README.md` | How to edit and re-render |
| `brag-output/composition/index.html` | The root composition: 11 scene hosts, 11 narration clips, the music lane and the sound effects |
| `brag-output/composition/compositions/*.html` | One file per scene: `hook`, `reveal`, `types`, `search`, `begin`, `areas`, `system`, `roadmap`, `ava`, `support`, `endcard` |
| `brag-output/composition/assets/shots/` | The captured screens, 2× scale, with BPOs blurred |
| `brag-output/composition/assets/vo/` | The 11 narration clips (`l01.wav` to `l11.wav`) |

### Scene timing (film seconds)

| Scene | Start | Length | Narration starts |
| --- | --- | --- | --- |
| hook | 0.0 | 5.9 | 0.6 |
| reveal | 5.9 | 4.7 | 6.2 |
| types | 10.6 | 8.7 | 10.9 |
| search | 19.3 | 7.0 | 19.6 |
| begin | 26.3 | 6.1 | 26.6 |
| areas | 32.4 | 8.0 | 32.7 |
| system | 40.4 | 5.9 | 40.7 |
| roadmap | 46.3 | 9.0 | 46.6 |
| ava | 55.3 | 11.9 | 55.6 |
| support | 67.2 | 7.6 | 67.5 |
| endcard | 74.8 | 8.2 | 75.3 |

Times inside a scene file are local to that scene: film time minus the scene's start.

## What's next

Nothing is in progress. These options were offered to the user but not yet picked up:

- **A British female voice** (Kokoro `bf_emma` or `bf_isabella`), which may suit an Australian and UK audience better than the American `af_heart`
- **An unblurred internal-only version**, if the video stays inside WiseTech Global
- **A short social cut** of about 30 seconds

Also worth doing:

- **Listen to the video once.** The mix was measured, not heard.
- **Re-capture the screens after any visible change to the hub**, or the video will show the old page (the recipe is below). A capture changes layout coordinates, so check the cursor targets and camera frames afterwards with `npx hyperframes snapshot`.
- **When the More from Atlas pages or D365 Basics go live,** they could get a beat in the video.
- **If Project status ever goes into a video,** it needs Mark Dunham's endorsement first, and Sehgal's sign-off for rollout communications.

Open items on the hub itself, from `README.md` (not part of this chat's work):

- SETTINGS still to set: `recordings`, `quickReference`, `d365Basics`, and the four More from Atlas paths
- The Australian legal entities in `COUNTRIES` need confirming before publishing

## How to change the video

Run these from `brag-output/composition`:

```sh
npx hyperframes check      # the gate: fix every error before rendering
npx hyperframes snapshot --at 10,20,30   # look at frames (PNGs under .hyperframes/artifacts/snapshots/)
npx hyperframes render --quality delivery -o ../brag.mp4
```

- A render takes about 4 minutes in a cloud container.
- After rendering, re-bake the poster as frame 0. From `brag-output`:

  ```sh
  ffmpeg -ss 7.8 -i brag.mp4 -frames:v 1 -q:v 2 brag.jpg
  ffmpeg -y -i brag.mp4 -i brag.jpg -filter_complex "[0:v][1:v]overlay=0:0:enable='eq(n,0)'[v]" -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart brag.poster.mp4 && mv brag.poster.mp4 brag.mp4
  ```

- **Changing a narration line:** regenerate its clip (setup below), normalise it, and if its length changes, move that scene's `data-start` and `data-duration` in `index.html` along with every later scene, narration clip and sound effect. Write "D365" as "D three sixty-five" and "AVA" as "Ava" for the voice.
- **Changing the voice:** regenerate all 11 lines with the new voice ID, then check their lengths against the table above.

### Setting up the tools in a fresh container

HyperFrames (version 0.8.230 was used) runs through `npx`. Its skills install with `npx hyperframes skills`. The older `hyperframes-core`, `-animation`, `-creative` and `-keyframes` skills are retired; their content lives in the `hyperframes` skill's references.

The voice needs Kokoro, which doesn't work out of the box here. This is what worked:

```sh
uv venv kokoro-venv --python 3.11
uv pip install --python kokoro-venv/bin/python kokoro-onnx soundfile
uv pip uninstall --python kokoro-venv/bin/python phonemizer
uv pip install --python kokoro-venv/bin/python phonemizer-fork
# The bundled espeak-ng library ignores its data path, so link the data where it looks for it
D=$(kokoro-venv/bin/python -c "import espeakng_loader as e; print(e.get_data_path())")
mkdir -p /home/runner/work/espeakng-loader/espeakng-loader/espeak-ng/_dynamic/share
ln -sfn "$D" /home/runner/work/espeakng-loader/espeakng-loader/espeak-ng/_dynamic/share/espeak-ng-data
export HYPERFRAMES_PYTHON=$PWD/kokoro-venv/bin/python
npx hyperframes tts "Right here. Meet the new and improved Atlas Training Hub." --voice af_heart -o l02.wav
```

Each clip was then normalised to −16 LUFS with ffmpeg's two-pass `loudnorm` (`I=-16:TP=-1.5:LRA=11`, `linear=true`).

### Recapturing the screens

Playwright is pre-installed in cloud containers. Run `python3 tools/build.py` first so the built page is current, then run this from the repository root with `node capture.js`. Against today's page it reproduces the committed captures pixel for pixel (checked on 12 November 2026).

```js
// capture.js: captures every screen the video uses into brag-output/composition/assets/shots
const { chromium } = require('playwright');
const ROOT = process.cwd();
const OUT = `${ROOT}/brag-output/composition/assets/shots`;
const PAGE = `file://${ROOT}/sharepoint/atlas-training-hub.html`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const open = async () => {
    await p.goto(PAGE);
    await p.evaluate(() => document.fonts.ready);
    await p.addStyleTag({ content: '.nm{filter:blur(5px)}' }); // blur BPO photos and names
    await p.waitForTimeout(800);
  };
  const shot = async (sel, name) => {
    const h = await p.$(sel); await h.scrollIntoViewIfNeeded();
    await p.mouse.move(2, 2); await p.waitForTimeout(300);
    await h.screenshot({ path: `${OUT}/${name}.png` });
  };
  await open();
  await p.screenshot({ path: `${OUT}/hero169.png`, clip: { x: 0, y: 0, width: 1440, height: 810 } });
  const pills = await p.$$('.pillar');
  for (let i = 0; i < pills.length; i++) await pills[i].screenshot({ path: `${OUT}/pillar${i + 1}.png` });
  await shot('.begin', 'begin');
  await shot('#areas .wrap', 'areas');
  await shot('#environments .wrap', 'envs');
  await shot('#roadmap .wrap', 'roadmap');
  await shot('#ava .wrap', 'ava');
  await shot('#support .wrap', 'support');
  // The search result: type the task, press Enter, clear focus so no focus ring shows
  await p.evaluate(() => scrollTo(0, 0));
  await p.fill('#heroQ', 'Vendor invoices'); await p.press('#heroQ', 'Enter'); await p.waitForTimeout(1200);
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  await shot('#library .wrap', 'library-vendor');
  // The guide finder filtered to Record to Report
  await open();
  await (await p.$('#areas .area[data-area=r2r]')).click(); await p.waitForTimeout(1200);
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  await shot('#library .wrap', 'library-r2r');
  await b.close();
})();
```

Then split the search result into the two images the search scene uses (the header and the result row animate separately):

```sh
python3 -c "
from PIL import Image
d='brag-output/composition/assets/shots/'; im=Image.open(d+'library-vendor.png'); w,h=im.size
im.crop((0,0,w,490)).save(d+'library-vendor-head.png'); im.crop((0,490,w,h)).save(d+'library-vendor-row.png')"
rm brag-output/composition/assets/shots/library-vendor.png
```

### Things that caught us out

- **The Atlas Program banner SVG** declares `width="1920"` with a 1440-wide viewBox. Rendered at 1440 × 123, its mark and logo sit centred on x ≈ 695. The end card crops it with `left: -232px` in a 926 px box.
- **Camera framing:** each scene places its screenshot in CSS-pixel page coordinates and moves a camera with `cam(cx, cy, scale)`. Pick centres so the frame edges fall in gutters, not through text. Earlier frames that cut words mid-line were reframed.
- **Images used twice** in one scene trigger a lint warning, which is why the search result is two files.
- **Sound effect clips** must have `data-duration` equal to their media length, or `check` warns.
- **Stretches longer than 3 s with nothing moving** fail the craft check, so each scene has a camera move, highlight or cursor action within every 3 s.
- **The capture's 2× scale** matters: the video zooms up to 3× on parts of the page, and 1× captures go soft.

## Repository and git state

- Repository: `Kintukka2/sharepoint-training-hub`, default branch `main`
- This chat worked on branch `claude/brave-dijkstra-xeg5j5`. Its PR (#26) is merged. This handoff file goes up on the same branch, restarted from `main`, in a new PR
- `brag-output/.gitignore` keeps HyperFrames' working folders (`composition/.hyperframes/`, render scratch folders) out of git
