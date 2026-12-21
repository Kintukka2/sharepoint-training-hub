"""Build the SharePoint HTML pages and their previews.

    python3 tools/build.py [--preview DIR]

For each page in sharepoint/src, embeds the WOFF2 fonts in sharepoint/fonts as base64 @font-face rules
and every src="images/..." or url("images/...") photo from sharepoint/images as a data URI (SharePoint
HTML pages run in a sandbox, so a page cannot rely on Google Fonts or on files next to it), fills the
script's `{} /* @photos */` with the Business Process Owners' photos in sharepoint/images/bpo, then writes
sharepoint/<page>.html: the single file to upload to Site Pages.

With --preview, also writes a body-only copy of each page into DIR for the Claude artifact preview, which
supplies its own document wrapper.

The Atlas site (sharepoint/site-src, one file per SharePoint page) builds the same way into sharepoint/site,
with three more steps: `<!-- @include path -->` and `/* @include path */` pull in the shared files in
site-src/_shared (styles, header, footer, data, runtime), `{} /* @links */` becomes the link registry
(_shared/links.json), and every link key a page uses must exist in the registry or the build fails. It also
writes the "page has moved" pointers listed in site-src/moved.json and docs/site/LINK-REGISTER.md.

    python3 tools/build.py --only Atlas-Training-Hub   # build one page (any part of its file name)

With --review DIR, writes a review copy of the Atlas site into DIR: the pages link to each other's files and show
review tags. With --single FILE, writes the same review copy as one self-contained HTML file to share or download:
the linked pages (Home, Support, Training, About, News) are each kept whole and shown in a full-window frame, and
links between them switch the page (with its #hash, so deep links such as About's #person-... still work).

    python3 tools/build.py --single /tmp/atlas-site.html
"""
import argparse
import base64
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "sharepoint" / "src"
FONTS = ROOT / "sharepoint" / "fonts"
IMAGES = ROOT / "sharepoint" / "images"
OUT_DIR = ROOT / "sharepoint"
FONTS_MARKER = re.compile(r"^[ \t]*<!-- @fonts:.*?-->[ \t]*\n", re.M)
PHOTOS = IMAGES / "bpo"
PHOTOS_MARKER = "{} /* @photos */"
IMAGE_REF = re.compile(r'(src="|url\(")images/([\w.-]+)"')
SITE_SRC = ROOT / "sharepoint" / "site-src"
SITE_OUT = ROOT / "sharepoint" / "site"
REGISTER_DOC = ROOT / "docs" / "site" / "LINK-REGISTER.md"
INCLUDE = re.compile(r"(?:<!--|/\*) @include ([\w./-]+) (?:-->|\*/)")
LINKS_MARKER = "{} /* @links */"
MAX_BYTES = 10 * 1024 * 1024
IMAGE_TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml"}

FACES = [
    ("DM Sans", 400, "DMSans-Regular.woff2"),
    ("DM Sans", 500, "DMSans-Medium.woff2"),
    ("DM Sans", 700, "DMSans-Bold.woff2"),
    ("DM Mono", 400, "DMMono-Regular.woff2"),
    ("DM Mono", 500, "DMMono-Medium.woff2"),
]


def font_css():
    rules = []
    for family, weight, file in FACES:
        data = base64.b64encode((FONTS / file).read_bytes()).decode("ascii")
        rules.append(
            f'@font-face{{font-family:"{family}";font-style:normal;font-weight:{weight};font-display:swap;'
            f'src:url(data:font/woff2;base64,{data}) format("woff2")}}'
        )
    return "<style>\n/* DM Sans and DM Mono, WiseTech Global brand typefaces (SIL Open Font License 1.1), Latin subset */\n" + "\n".join(rules) + "\n</style>\n"


def image_uri(match):
    file = IMAGES / match.group(2)
    if not file.is_file():
        raise SystemExit(f"missing image {file.relative_to(ROOT)}")
    data = base64.b64encode(file.read_bytes()).decode("ascii")
    return f'{match.group(1)}data:{IMAGE_TYPES[file.suffix.lower()]};base64,{data}"'


def photos_js():
    """The BPO photos as a script object, keyed by file name without extension (sarah-ge.jpg is "sarah-ge")."""
    files = sorted(f for f in PHOTOS.glob("*") if f.suffix.lower() in IMAGE_TYPES) if PHOTOS.is_dir() else []
    entries = [f'"{f.stem.lower()}": "data:{IMAGE_TYPES[f.suffix.lower()]};base64,{base64.b64encode(f.read_bytes()).decode("ascii")}"' for f in files]
    return "{" + ", ".join(entries) + "}"


def build_page(src_path):
    src = src_path.read_text(encoding="utf-8")
    page, count = FONTS_MARKER.subn(lambda m: font_css(), src)
    if count != 1:
        raise SystemExit(f"expected one @fonts marker in {src_path}, found {count}")
    page = IMAGE_REF.sub(image_uri, page)
    page = page.replace(PHOTOS_MARKER, photos_js())
    out = OUT_DIR / src_path.name
    out.write_text(page, encoding="utf-8")
    return out, page


def build_preview(page, path):
    head = re.search(r"<head>(.*?)</head>", page, re.S).group(1)
    body = re.search(r"<body>(.*?)</body>", page, re.S).group(1)
    head = re.sub(r'<meta (charset|name="viewport")[^>]*>\n?', "", head)
    head = head.replace("</title>", '</title>\n<meta name="claude:viewport-fit-sides" content="cover">', 1)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(head.strip() + "\n" + body.strip() + "\n", encoding="utf-8")


def load_registry():
    reg = json.loads((SITE_SRC / "_shared" / "links.json").read_text(encoding="utf-8"))
    reg.pop("_about", None)
    return reg


def include(text, depth=0):
    if depth > 5:
        raise SystemExit("@include nested too deep")
    def sub(m):
        path = SITE_SRC / m.group(1)
        if not path.is_file():
            raise SystemExit(f"missing include {path.relative_to(ROOT)}")
        body = path.read_text(encoding="utf-8")
        if path.suffix == ".js" and "</script" in body.lower():
            raise SystemExit(f"{path.name} contains </script, which would end the inline script early")
        return include(body, depth + 1)
    return INCLUDE.sub(sub, text)


LINK_USES = [
    re.compile(r'data-link="([A-Za-z]\w*)"'),
    re.compile(r"\b(?:Atlas\.)?url\(\s*[\"']([A-Za-z]\w*)[\"']"),
    re.compile(r'\blink:\s*"([A-Za-z]\w*)"'),
    re.compile(r'\["[^"\]]* [^"\]]*",\s*"([A-Za-z]\w*)"\]'),  # ["Link text", "key"] pairs, as in the FAQ links
]


def link_keys(text):
    keys = set()
    for rx in LINK_USES:
        keys.update(rx.findall(text))
    return keys


def allow_links(page, reg):
    """SharePoint opens an outside address from an HTML page only when that address is written in the uploaded file as
    a link (found on the first upload, 21 Dec 2026: a link whose href the script sets on load shows "This link can't be
    opened"). The pages set their hrefs from the registry at load, so each page carries every registry URL once more as
    a real link, in a hidden list just before </body>. Exact strings: the page's script uses these URLs as they stand."""
    urls = sorted({e["url"] for e in reg["links"].values() if isinstance(e, dict) and e.get("url", "").startswith("http")})
    if "</body>" not in page:
        raise SystemExit("a site page has no </body> to put the allowed links before")
    items = "".join(f'<a href="{html.escape(u, quote=True)}" tabindex="-1">{i}</a>' for i, u in enumerate(urls, 1))
    block = f'<div hidden aria-hidden="true" data-allowed-links>{items}</div>\n'
    return page.replace("</body>", block + "</body>", 1)


def build_site_page(src_path, reg, uses, out_dir=None):
    src = src_path.read_text(encoding="utf-8")
    page = include(src)
    page, count = FONTS_MARKER.subn(lambda m: font_css(), page)
    if count != 1:
        raise SystemExit(f"expected one @fonts marker in {src_path.name}, found {count}")
    if LINKS_MARKER not in page:
        raise SystemExit(f"{src_path.name} does not include the shared runtime (no {LINKS_MARKER})")
    keys = link_keys(page)
    unknown = sorted(k for k in keys if k not in reg["links"])
    if unknown:
        raise SystemExit(f"{src_path.name} uses link keys missing from links.json: {', '.join(unknown)}")
    for k in keys:
        uses.setdefault(k, set()).add(src_path.stem)
    page = page.replace(LINKS_MARKER, json.dumps(reg, ensure_ascii=False, separators=(",", ":")))
    page = allow_links(page, reg)
    page = IMAGE_REF.sub(image_uri, page)
    page = page.replace(PHOTOS_MARKER, photos_js())
    size = len(page.encode("utf-8"))
    if size > MAX_BYTES:
        raise SystemExit(f"{src_path.name} is {size / 1048576:.1f} MB, over SharePoint's 10 MB limit")
    out_dir = out_dir or SITE_OUT
    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / src_path.name
    out.write_text(page, encoding="utf-8")
    return out, page


def build_moved(reg, uses):
    """One small page per retired URL, pointing at its new home (site-src/moved.json)."""
    spec = SITE_SRC / "moved.json"
    if not spec.is_file():
        return []
    template = (SITE_SRC / "_shared" / "moved.html").read_text(encoding="utf-8")
    outs = []
    for m in json.loads(spec.read_text(encoding="utf-8"))["pages"]:
        if m["to"] not in reg["links"]:
            raise SystemExit(f"moved.json: {m['file']} points at unknown link key {m['to']}")
        uses.setdefault(m["to"], set()).add(m["file"])
        text = template
        for k, v in {"FILE": m["file"], "OLD": m["old"], "TO": m["to"], "HASH": m.get("hash", ""), "NEW": reg["links"][m["to"]]["label"], "WHY": m["why"]}.items():
            text = text.replace("{{" + k + "}}", html.escape(v, quote=True))
        tmp = SITE_SRC / f"_moved_{m['file']}.html"
        try:
            tmp.write_text(text, encoding="utf-8")
            out, page = build_site_page(tmp, reg, {})
        finally:
            tmp.unlink(missing_ok=True)
        final = SITE_OUT / f"{m['file']}.html"
        out.replace(final)
        outs.append((final, page))
    return outs


def write_register(reg, uses):
    pages = {p.stem for p in SITE_SRC.glob("*.html")}
    lines = [
        "# Atlas link register",
        "",
        "Generated by `tools/build.py` from `sharepoint/site-src/_shared/links.json`. Don't edit this file: change the registry and rebuild.",
        "",
        f"Site: {reg['siteUrl']} · links inside the site open with `{reg['linkTarget']}`, links outside it open in a new tab.",
        "",
        "Status: **live** is checked in the 15 Dec 2026 audit or already in use; **verify** needs checking on the site; **todo** isn't set yet, so the link shows as inactive.",
        "",
    ]
    counts = {}
    for e in reg["links"].values():
        counts[e["status"]] = counts.get(e["status"], 0) + 1
    lines.append("| Status | Links |\n| --- | --- |")
    for st in ("live", "verify", "todo"):
        lines.append(f"| {st} | {counts.get(st, 0)} |")
    lines.append("")
    groups = {}
    for key, e in reg["links"].items():
        groups.setdefault(e["group"], []).append((key, e))
    for g, entries in groups.items():
        lines += [f"## {g}", "", "| Key | Label | Target | Status | Used on | Note |", "| --- | --- | --- | --- | --- | --- |"]
        for key, e in entries:
            target = f"`{e['path']}`" if e.get("path") else (f"<{e['url']}>" if e.get("url") else "*not set*")
            used = ", ".join(sorted(uses.get(key, []))) or "*not used yet*"
            note = e.get("note", "").replace("|", "\\|")
            lines.append(f"| `{key}` | {e['label']} | {target} | {e['status']} | {used} | {note} |")
        lines.append("")
    REGISTER_DOC.parent.mkdir(parents=True, exist_ok=True)
    REGISTER_DOC.write_text("\n".join(lines), encoding="utf-8")
    return REGISTER_DOC


# The pages in the one-file review copy (--single), in nav order: file name -> the key in its address (#about).
# Getting started is parked (data.js), so it's left out.
SINGLE_PAGES = {
    "Atlas-Program-Home.html": "home",
    "Atlas-D365-Support-Hub.html": "support",
    "Atlas-Training-Hub.html": "training",
    "What-is-Atlas.html": "about",
    "Communication-Hub.html": "news",
}

SINGLE_HOOK = """<script>(function(){var K=%s;
if(window.__ATLAS_HASH__){try{history.replaceState(null,"",window.__ATLAS_HASH__)}catch(e){try{location.hash=window.__ATLAS_HASH__}catch(_){}}}
document.addEventListener("click",function(e){if(e.defaultPrevented)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;
var m=/^(?:\\.\\/)?([A-Za-z0-9-]+\\.html)(#.*)?$/.exec(a.getAttribute("href")||"");if(!m||!K[m[1]])return;
e.preventDefault();parent.postMessage({atlasGo:K[m[1]],hash:m[2]||""},"*");},false);})();</script>"""

SINGLE_WRAPPER = """<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atlas site review</title>
<meta name="claude:search" content="A review copy of the rebuilt Atlas SharePoint site for Dynamics 365 at WiseTech Global: five linked pages (Home with a rollout globe, Training Hub, Support Hub, News, About). Browse the training library, support, news and program pages.">
<style>
html, body { margin: 0; height: 100%; background: #141e30; }
iframe { display: block; width: 100%; height: 100%; border: 0; }
</style>
</head>
<body>
<iframe id="atlas" title="Atlas"></iframe>
<script>
/* A review copy of the Atlas site in one file (tools/build.py --single). Each page is shown whole in the frame;
   links between pages switch it, and the address (#about, #about/person-...) says which page is open, so it
   can be bookmarked or shared. */
(function () {
  var PAGES = __PAGES__;
  var frame = document.getElementById("atlas");
  function show(key, hash, push) {
    if (!PAGES[key]) { key = "home"; hash = ""; }
    var html = PAGES[key];
    if (hash) html = html.replace("<head>", "<head>\\n<script>window.__ATLAS_HASH__=" + JSON.stringify(hash).replace(/</g, "\\\\u003c") + ";<\\/script>");
    frame.srcdoc = html;
    var addr = "#" + key + (hash ? "/" + hash.slice(1) : "");
    try { if (push) history.pushState(null, "", addr); else history.replaceState(null, "", addr); } catch (e) {}
  }
  function fromAddress() {
    var m = /^#([a-z]+)(?:\\/(.*))?$/.exec(location.hash || "");
    show(m ? m[1] : "home", m && m[2] ? "#" + m[2] : "", false);
  }
  window.addEventListener("message", function (e) {
    if (e.source !== frame.contentWindow || !e.data || !e.data.atlasGo) return;
    show(e.data.atlasGo, e.data.hash, true);
  });
  window.addEventListener("popstate", fromAddress);
  fromAddress();
})();
</script>
</body>
</html>
"""


def build_single(review_dir, out):
    """Bundle a review copy's linked pages into one self-contained HTML file."""
    keys = dict(SINGLE_PAGES, **{"index.html": "home"})
    hook = SINGLE_HOOK % json.dumps(keys)

    def js(text):
        # A JSON string is valid JS; escaping every "<" means nothing in the pages can close this script element
        return json.dumps(text).replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")

    parts = []
    for name, key in SINGLE_PAGES.items():
        page = (review_dir / name).read_text(encoding="utf-8")
        if "<head>" not in page:
            raise SystemExit(f"{name}: no <head> to add the link hook to")
        parts.append(f"{json.dumps(key)}:{js(page.replace('<head>', '<head>' + chr(10) + hook, 1))}")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(SINGLE_WRAPPER.replace("__PAGES__", "{" + ",".join(parts) + "}"), encoding="utf-8")
    return out


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", type=pathlib.Path, help="also write each page's artifact preview fragment into this folder")
    parser.add_argument("--only", help="build only the pages whose file name contains this text")
    parser.add_argument("--review", type=pathlib.Path, help="write a review copy of the Atlas site into this folder: pages link to each other's files and show review tags; Home is also index.html")
    parser.add_argument("--single", type=pathlib.Path, help="write the review copy as one self-contained HTML file to share or download")
    args = parser.parse_args()
    if args.single:
        import tempfile
        with tempfile.TemporaryDirectory() as tmp:
            reg = load_registry()
            reg["review"] = True
            for src_path in sorted(SITE_SRC.glob("*.html")):
                build_site_page(src_path, reg, {}, pathlib.Path(tmp))
            out = build_single(pathlib.Path(tmp), args.single)
        print(f"wrote {out} ({out.stat().st_size / 1e6:.1f} MB)")
        raise SystemExit(0)
    if args.review:
        reg = load_registry()
        reg["review"] = True
        for src_path in sorted(SITE_SRC.glob("*.html")):
            out, page = build_site_page(src_path, reg, {}, args.review)
            print(f"wrote {out} ({len(page.encode('utf-8')) / 1024:.0f} KB)")
        (args.review / "index.html").write_bytes((args.review / "Atlas-Program-Home.html").read_bytes())
        raise SystemExit(0)
    reg = load_registry() if SITE_SRC.is_dir() else None
    uses = {}
    for src_path in sorted(SITE_SRC.glob("*.html")) if reg else []:
        if args.only and args.only.lower() not in src_path.stem.lower():
            continue
        out, page = build_site_page(src_path, reg, uses)
        print(f"wrote {out.relative_to(ROOT)} ({len(page.encode('utf-8')) / 1024:.0f} KB)")
        if args.preview:
            build_preview(page, args.preview / "site" / src_path.name)
    if reg and not args.only:
        for out, page in build_moved(reg, uses):
            print(f"wrote {out.relative_to(ROOT)} ({len(page.encode('utf-8')) / 1024:.0f} KB)")
        print(f"wrote {write_register(reg, uses).relative_to(ROOT)}")
    for src_path in sorted(SRC_DIR.glob("*.html")):
        if args.only and args.only.lower() not in src_path.stem.lower():
            continue
        out, page = build_page(src_path)
        print(f"wrote {out.relative_to(ROOT)} ({len(page.encode('utf-8')) / 1024:.0f} KB)")
        if args.preview:
            preview = args.preview / src_path.name
            build_preview(page, preview)
            print(f"wrote {preview}")
