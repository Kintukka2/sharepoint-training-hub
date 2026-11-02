# Atlas Training Hub launch video

An 83-second narrated launch film for the Atlas Training Hub, built with [HyperFrames](https://hyperframes.heygen.com) from real captures of `sharepoint/atlas-training-hub.html`.

| Path | What it is |
| --- | --- |
| `brag.mp4` | The video: 1920 × 1080, 30 fps, female narration, music and UI sounds |
| `brag.jpg` | Poster frame (also baked in as the video's first frame, so players show it as the thumbnail) |
| `share-copy.txt` | A caption to post with it |
| `brag-plan.md` | Angle, storyboard and the voiceover script |
| `composition-brief.md` | The brief the composition was built from |
| `composition/` | The editable HyperFrames project: `index.html` (scenes, narration, music, sounds) and one file per scene in `compositions/` |

## What it shows

Real screens of the hub, captured with Playwright at 2× and played as the page scrolls: the hero, the resource types, a search for "Vendor invoices" that returns PG 301, Start here, Business areas and the guide finder filtered to R2R, the D365 Production card, Your roadmap, AVA and Support.

- **Business Process Owner photos and names are blurred** in every capture: they're real people, and the video may be shared beyond the hub's audience.
- **Project status is left out.** Its content needs Mark Dunham's endorsement before it's published anywhere new (see `CLAUDE.md`).
- **More from Atlas and the D365 Basics button are left out**: their pages are still in development.

## Edit and re-render

```sh
cd brag-output/composition
npx hyperframes preview      # edit in the browser studio
npx hyperframes check        # the gate: 0 errors before rendering
npx hyperframes render --quality delivery -o ../brag.mp4
```

The narration is 11 clips in `composition/assets/vo/`, made with Kokoro (`af_heart` voice) through `npx hyperframes tts` and normalised to −16 LUFS. To change a line, regenerate its clip, then adjust the scene timings in `index.html` if its length changes. "D365" is written "D three sixty-five" for the voice.

The captures come from the built page, so re-capture them after a visible change to the hub, or the video will show the old page.
