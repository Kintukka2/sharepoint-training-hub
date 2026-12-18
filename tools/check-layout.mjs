// Check the built Atlas pages for the house layout rules at every width from phone to desktop:
//   1. no word alone on a line, in any block of text with more than one word (CLAUDE.md)
//   2. no sideways scrolling
//
//   node tools/check-layout.mjs                      # every page in sharepoint/site
//   node tools/check-layout.mjs Atlas-Training-Hub   # pages whose file name contains this
//   WIDTHS=360,1440 node tools/check-layout.mjs ...  # other widths
//
// Mark an element data-allow-single when one word on a line is intended (a label in a narrow tile, say).
// Exit code 1 when anything fails. Uses the Playwright and Chromium already installed in the environment.
import { createRequire } from "module";
import { readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "sharepoint", "site");
const WIDTHS = (process.env.WIDTHS || "360,390,480,600,768,900,1024,1100,1280,1440").split(",").map(Number);
const filter = process.argv[2] || "";
const files = readdirSync(SITE).filter((f) => f.endsWith(".html") && f.toLowerCase().includes(filter.toLowerCase()));

const browser = await chromium.launch();
let failures = 0;
for (const file of files) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  // A script error can leave a page half-built while its layout still passes, so it counts as a failure
  page.on("pageerror", (e) => { failures++; console.log(`${file}  script error: ${e.message}`); });
  await page.goto(pathToFileURL(join(SITE, file)).href);
  await page.evaluate(() => document.fonts.ready);
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(120);
    const res = await page.evaluate(() => {
      const BLOCK = "h1,h2,h3,h4,h5,p,li,dt,dd,summary,figcaption,blockquote,label,td,th,small,b,strong,span,a,button,div";
      const isInline = (el) => getComputedStyle(el).display === "inline";
      const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.opacity !== "0"; };
      const out = [];
      for (const el of document.querySelectorAll(BLOCK)) {
        if (isInline(el) || !visible(el) || el.closest("[data-allow-single], .sr, [aria-hidden='true'], svg, kbd, dialog:not([open]), .marquee")) continue;
        // words whose nearest non-inline ancestor is this element
        const words = [];
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const n = walk.currentNode;
          let p = n.parentElement;
          while (p !== el && isInline(p)) p = p.parentElement;
          if (p !== el || n.parentElement.closest(".sr")) continue;
          const re = /[^ \t\n\r]+/g;
          let m;
          while ((m = re.exec(n.nodeValue))) {
            if (!/[A-Za-z0-9]/.test(m[0])) continue;
            const r = document.createRange();
            r.setStart(n, m.index);
            r.setEnd(n, m.index + m[0].length);
            const rects = Array.from(r.getClientRects()).filter((x) => x.width > 0);
            if (rects.length) words.push({ t: m[0], top: Math.round(rects[0].top), n: rects.length });
          }
        }
        if (words.length < 2) continue;
        const lines = [];
        for (const w of words) {
          const line = lines.find((l) => Math.abs(l.top - w.top) <= 4);
          if (line) line.words.push(w.t); else lines.push({ top: w.top, words: [w.t] });
        }
        if (lines.length < 2) continue;
        const lone = lines.filter((l) => l.words.length === 1 && !/ /.test(l.words[0]));
        if (lone.length) out.push({ text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 90), lone: lone.map((l) => l.words[0]).join(", "), tag: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).join(".") : "") });
      }
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      let wide = [];
      if (overflow) wide = Array.from(document.querySelectorAll("body *")).filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && !e.closest(".marquee, .sr, dialog")).slice(0, 5).map((e) => e.tagName.toLowerCase() + "." + String(e.className).trim().split(/\s+/).join("."));
      return { lone: out, overflow, wide };
    });
    for (const l of res.lone) { failures++; console.log(`${file} @${w}px  lone word "${l.lone}" in <${l.tag}>: ${l.text}`); }
    if (res.overflow) { failures++; console.log(`${file} @${w}px  scrolls sideways: ${res.wide.join(" ")}`); }
  }
  await page.close();
}
await browser.close();
console.log(failures ? `\n${failures} layout problem(s) in ${files.length} page(s)` : `OK: ${files.length} page(s) at ${WIDTHS.join(", ")} px`);
process.exit(failures ? 1 : 0);
