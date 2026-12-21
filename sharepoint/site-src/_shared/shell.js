/* =====================================================================
   ATLAS SHELL RUNTIME: shared by every page (tools/build.py inlines it)
   window.Atlas: links, icons, the header and menu, site search (Ctrl K),
   notices, the no-lone-word rule, reveal, rolling numbers, contours, storage.
   Page scripts run after this file; Atlas.init() runs on DOMContentLoaded,
   so markup a page renders straight away is covered. For markup rendered
   later (filters, tabs), call Atlas.refresh(container).
   ===================================================================== */
window.Atlas = (function () {
  "use strict";

  const REG = {} /* @links */;
  const D = window.ATLAS_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "";
  document.documentElement.classList.add("js");

  /* ---------- Links ----------
     Inside SharePoint every key resolves to its registry URL. Opened from disk or localhost, or built with
     --review (a review copy),
     the six Atlas pages point at the built files next to each other, so the whole site can be clicked through. */
  const site = REG.siteUrl.replace(/\/+$/, "");
  const local = REG.review === true || location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const PAGE_KEYS = new Set(["home", "start", "training", "support", "news", "about"]);
  // Encode only what isn't already safe in a URL, and keep any %XX escapes the registry already has (encodeURI on a
  // path holding %2F would turn it into %252F and break the link)
  const encodePath = (p) => p.replace(/%(?![0-9A-Fa-f]{2})|[^A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]/g, (c) => encodeURIComponent(c));
  function url(key, hash) {
    const e = REG.links[key];
    if (!e) { console.warn("Atlas: unknown link", key); return ""; }
    let u = "";
    if (local && PAGE_KEYS.has(key)) u = e.path.split("/").pop().replace(/\.aspx$/, ".html");
    else if (e.path) u = site + encodePath(e.path);
    else u = e.url || "";
    return u && hash ? `${u}#${hash}` : u;
  }
  const isInternal = (u) => u.startsWith(site) || (local && !/^https?:/.test(u));
  function setLink(a, u, key) {
    if (!u) {
      a.removeAttribute("href");
      a.setAttribute("data-unset", "");
      a.setAttribute("aria-disabled", "true");
      a.title = "Link not set yet";
      missing.add(key);
      return;
    }
    a.href = u;
    a.removeAttribute("data-unset");
    a.removeAttribute("aria-disabled");
    if (isInternal(u)) a.target = local ? "_self" : REG.linkTarget;
    else { a.target = "_blank"; a.rel = "noopener"; if (!a.querySelector(".sr-new")) a.insertAdjacentHTML("beforeend", '<span class="sr sr-new"> (opens in a new tab)</span>'); }
  }
  const missing = new Set();
  const pgUrl = (num) => {
    const g = D.pgs.find((p) => p.num === num);
    return g ? site + encodeURI(REG.links.procedureGuideFiles.path + g.file) : "";
  };
  // A person's directory link: people search filtered to them, with their profile card first. It needs their
  // directory object ID and email (oid, mail in data.js); without them there's no link, since a plain name search
  // finds documents, not the person.
  const personUrl = (p) => (p.oid && p.mail && REG.tenantId ? url("peopleCard") + encodeURIComponent(`${p.oid}@${REG.tenantId}|${p.mail}`) : "");
  // A stream's name with its acronym, such as "Order to Cash (O2C)". Short labels that aren't acronyms (Proc.) and
  // names that are their own code (RCTI, Tax) stay as the name.
  const areaLabel = (a) => (/^[A-Z][A-Z0-9]{1,3}$/.test(a.code) && a.code !== a.name ? `${a.name} (${a.code})` : a.name);
  // What a business process owner owns, the same way: "Plan to Analyse (P2A)"
  const ownsLabel = (p) => (p.owns ? (p.ownsCode ? `${p.owns} (${p.ownsCode})` : p.owns) : "");
  const postUrl = (p) => (p.file ? site + encodeURI(REG.links[p.folder || "commsCurrent"].path + p.file) : "");
  function applyLinks(root = document) {
    $$("a[data-link]", root).forEach((a) => setLink(a, url(a.dataset.link, a.dataset.hash), a.dataset.link));
    $$("a[data-pg]", root).forEach((a) => setLink(a, pgUrl(a.dataset.pg), "pg " + a.dataset.pg));
    $$("a[data-mail]", root).forEach((a) => { a.href = `mailto:${a.dataset.mail}?subject=${encodeURIComponent(REG.mailSubject)}`; a.removeAttribute("target"); });
  }

  /* ---------- House rule: no word alone on a line ----------
     CSS text-wrap (balance on headings, pretty on prose) does most of it; this binds the last two words of each
     description and title with a no-break space as a backstop. Pages add their own selectors with
     Atlas.prose.add(".sel"). tools/check-layout.mjs checks the rendered result at every width. */
  const PROSE = ["h1", "h2", "h3", "h4", "p", "small", "li", "dd", "dt", "summary", "figcaption", "blockquote", ".lead", ".card b", ".step b", "label"];
  const SPACE = /[ \t\n\r]/;
  function bind(el) {
    if (el.closest("[data-nobind]")) return;
    const texts = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (/\S/.test(walk.currentNode.nodeValue) && !walk.currentNode.parentElement.closest(".sr, kbd, .tag, .pg-pill, .badge, svg")) texts.push(walk.currentNode);
    let word = false;
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i].nodeValue;
      for (let j = t.length - 1; j >= 0; j--) {
        if (t[j] === " " && word) return;
        if (!SPACE.test(t[j])) { word = true; continue; }
        if (!word) continue;
        let k = j;
        while (k > 0 && SPACE.test(t[k - 1])) k--;
        if (k === 0 && i > 0 && j === 0) { texts[i].nodeValue = " " + t.slice(j + 1); return; }
        texts[i].nodeValue = `${t.slice(0, k)} ${t.slice(j + 1)}`;
        return;
      }
    }
  }
  function keepLastWordsTogether(root = document) {
    const sel = PROSE.join(", ");
    const els = root.matches && root.matches(sel) ? [root] : $$(sel, root);
    els.forEach((el) => { if (el.textContent.trim().split(/\s+/).length > 2) bind(el); });
  }
  const prose = { add: (s) => PROSE.push(...s.split(",").map((x) => x.trim()).filter(Boolean)) };

  /* ---------- Reveal (blur fade) and rolling numbers ---------- */
  let io;
  function reveal(root = document) {
    const els = $$("[data-reveal]:not(.in), [data-count]:not([data-counted])", root);
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(show); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  }
  function show(el) {
    if (el.hasAttribute("data-reveal")) el.classList.add("in");
    if (el.hasAttribute("data-count") && !el.hasAttribute("data-counted")) roll(el, el.dataset.count);
  }
  // Odometer roll, after the number-roll component: each digit is a column of 0-9 that slides to its value,
  // with a stagger from the right. Screen readers get the plain number.
  // Clicking a number that has already counted up plays its count again, for that box only
  document.addEventListener("click", (e) => {
    const box = e.target.closest(".stat");
    const n = box && box.querySelector("[data-count][data-counted]");
    if (n && !e.target.closest("a, button")) roll(n, n.dataset.count);
  });
  function roll(el, value) {
    el.setAttribute("data-counted", "");
    const s = String(value);
    if (reduced) { el.textContent = s; return; }
    el.setAttribute("aria-label", s);
    el.innerHTML = s.split("").map((ch, i) => /\d/.test(ch)
      ? `<span class="roll" aria-hidden="true"><span class="roll-col" style="transition-delay:${(s.length - i) * 90}ms">${"0123456789".split("").map((d) => `<span>${d}</span>`).join("")}</span></span>`
      : `<span aria-hidden="true">${esc(ch)}</span>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$(".roll-col", el).forEach((col, i) => { const d = s.replace(/\D/g, "")[i]; col.style.transform = `translateY(-${d}em)`; });
    }));
  }

  /* ---------- Contour lines: the topographic map behind every hero ----------
     Deterministic per page (seed), hairline paths in the page accent. */
  function contours(svg, seed = 1, opts = {}) {
    const W = 1440, H = 640;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    const rnd = (() => { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); })();
    const peaks = Array.from({ length: opts.peaks || 3 }, () => ({ x: W * (0.45 + rnd() * 0.55), y: H * (rnd() * 0.9 + 0.05), r: 140 + rnd() * 160 }));
    const rings = opts.rings || 9;
    const op = opts.opacity || 0.22;
    let out = "";
    peaks.forEach((pk, pi) => {
      const ph = rnd() * 6.28, ph2 = rnd() * 6.28;
      for (let k = 1; k <= rings; k++) {
        const r = (pk.r / rings) * k * 1.9;
        let d = "";
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          const wob = 1 + 0.16 * Math.sin(3 * t + ph + k * 0.3) + 0.08 * Math.sin(5 * t + ph2 - k * 0.2);
          const x = pk.x + Math.cos(t) * r * wob * 1.25, y = pk.y + Math.sin(t) * r * wob * 0.85;
          d += (a ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        out += `<path d="${d}Z" style="opacity:${(op * (1 - k / (rings + 3)) + 0.04).toFixed(3)}"${pi === 0 && k === rings - 2 && !reduced ? ' class="ct-draw"' : ""}/>`;
      }
    });
    svg.innerHTML = out;
  }

  /* ---------- Browser storage: an optional extra (CLAUDE.md). Every call is safe when storage is blocked ---------- */
  const store = (() => {
    let ok = false;
    try { localStorage.setItem("atlas-test", "1"); localStorage.removeItem("atlas-test"); ok = true; } catch (e) { ok = false; }
    return {
      ok,
      get(k, d) { if (!ok) return d; try { const v = localStorage.getItem("atlas:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
      set(k, v) { if (!ok) return false; try { localStorage.setItem("atlas:" + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    };
  })();

  /* ---------- Small helpers ---------- */
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function fmtDate(iso, style = "long") {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    // A month with no day (YYYY-MM), such as a go-live month, shows as month and year only
    if (!d) return style === "short" ? `${MONTHS[m - 1].slice(0, 3)} ${y}` : `${MONTHS[m - 1]} ${y}`;
    if (style === "month") return `${MONTHS[m - 1]} ${y}`;
    if (style === "short") return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
    return `${d} ${MONTHS[m - 1]} ${y}`;
  }
  const today = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  function toast(msg) {
    const t = $("#atlasToast");
    if (!t) return;
    t.innerHTML = icon("i-check") + `<span>${esc(msg)}</span>`;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  // Tabs: [role=tablist] with [role=tab][aria-controls]; arrow keys move, Home/End jump. onChange(tab) optional.
  function tabs(list, onChange) {
    const ts = $$('[role="tab"]', list);
    const select = (t, focus) => {
      ts.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; const p = x.getAttribute("aria-controls"); if (p && document.getElementById(p)) document.getElementById(p).hidden = !on; });
      if (focus) t.focus();
      if (onChange) onChange(t);
    };
    ts.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ts.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        select(ts[(n + ts.length) % ts.length], true);
      });
    });
    return { select };
  }
  // Segmented control with a sliding thumb: .seg > button[aria-pressed]
  function seg(el, onChange) {
    const bs = $$("button", el);
    let thumb = $(".seg-thumb", el);
    if (!thumb) { thumb = document.createElement("span"); thumb.className = "seg-thumb"; thumb.setAttribute("aria-hidden", "true"); el.prepend(thumb); }
    const place = () => { const b = bs.find((x) => x.getAttribute("aria-pressed") === "true") || bs[0]; thumb.style.left = b.offsetLeft + "px"; thumb.style.width = b.offsetWidth + "px"; };
    bs.forEach((b) => b.addEventListener("click", () => { bs.forEach((x) => x.setAttribute("aria-pressed", x === b)); place(); if (onChange) onChange(b); }));
    window.addEventListener("resize", place);
    if (document.fonts) document.fonts.ready.then(place);
    place();
  }

  /* ---------- Header: current page and the phone menu ---------- */
  function shell() {
    $$("[data-nav]").forEach((a) => { if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); });
    const btn = $("[data-menu]"), sheet = $("#atlasSheet");
    if (btn && sheet) {
      btn.addEventListener("click", () => { const open = sheet.hidden; sheet.hidden = !open; btn.setAttribute("aria-expanded", open); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { sheet.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); } });
    }
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $$("[data-kbd]").forEach((k) => (k.textContent = mac ? "⌘ K" : "Ctrl K"));
  }

  /* ---------- Notices ---------- */
  function notices() {
    const slot = $("#atlasNotice");
    if (!slot) return;
    const now = today(), demo = /demo-notice/.test(location.hash);
    const dismissed = store.get("notices-dismissed", []);
    const n = D.notices.find((x) => (demo || (x.start <= now && now <= x.end)) && (!x.pages.length || x.pages.includes(page)) && !dismissed.includes(x.id));
    if (!n) return;
    slot.innerHTML = `<div class="notice ${n.tone === "info" ? "info" : ""}" role="region" aria-label="Notice"><div class="wrap notice-row">${icon(n.tone === "info" ? "i-info" : "i-alert")}<p><b>${esc(n.title)}</b>${esc(n.text)}</p>${n.link ? `<a data-link="${n.link}">${esc(n.linkText || "Read more")}</a>` : ""}<button class="notice-x" type="button" aria-label="Dismiss notice">${icon("i-close", "ic sm")}</button></div></div>`;
    $(".notice-x", slot).addEventListener("click", () => { slot.innerHTML = ""; store.set("notices-dismissed", dismissed.concat(n.id)); });
  }

  /* ---------- Site search (command palette, after cmdk) ----------
     Searches the pages, every procedure guide, the library collections, FAQs, people, the glossary and news.
     A guide number goes straight to its guide. Results are real links, so Enter opens them. */
  let INDEX = null;
  function buildIndex() {
    const items = [];
    const add = (o) => items.push(Object.assign({ words: (o.title + " " + (o.sub || "") + " " + (o.keys || "")).toLowerCase() }, o));
    D.pages.filter((p) => !p.parked).forEach((p) => add({ group: "Pages", title: p.title, sub: p.blurb, icon: p.icon, tone: { cobalt: "cobalt", peach: "peach", sky: "sky", mint: "mint", lime: "lime", violet: "violet", ink: "ink" }[p.accent], href: url(p.key), keys: p.nav }));
    add({ group: "Actions", title: "Submit a D365 support request", sub: "Microsoft Forms, for anything broken in D365", icon: "i-support", tone: "lime", href: url("supportForm"), keys: "help ticket bug issue broken form" });
    add({ group: "Actions", title: "Ask AVA in Microsoft Teams", sub: "Answers from approved procedure guides", icon: "i-ava", tone: "violet", href: url("ava"), keys: "assistant chat bot help how" });
    add({ group: "Actions", title: "Open D365 Production", sub: "The live system: every transaction is real", icon: "i-monitor", tone: "ink", href: url("d365Production"), keys: "login sign in dynamics" });
    add({ group: "Actions", title: "Request access changes", sub: "D365 user maintenance form (restricted)", icon: "i-key", tone: "peach", href: url("userMaintenanceForm"), keys: "access security role user maintenance permissions" });
    D.pgs.forEach((g) => { const a = D.areas[g.area]; add({ group: "Procedure guides", title: `PG ${g.num} ${g.title}`, sub: `${areaLabel(a)} · PDF`, icon: a.icon, tone: "peach", href: pgUrl(g.num), keys: `${g.num} ${a.code} ${a.name} guide pg`, num: g.num }); });
    D.collections.forEach((c) => add({ group: "Library", title: c.name, sub: c.blurb, icon: c.icon, tone: c.tone, href: url(c.key), keys: c.short }));
    Object.entries(D.areas).forEach(([k, a]) => add({ group: "Business areas", title: areaLabel(a), sub: a.blurb, icon: a.icon, tone: "peach", href: url("training", "area-" + k), keys: a.code }));
    D.faqs.forEach((f, i) => add({ group: "FAQs", title: f.q, sub: f.a, icon: "i-question", tone: "lime", href: url("support", "faq-" + (i + 1)) }));
    D.people.filter((p, i, arr) => arr.findIndex((x) => x.name === p.name) === i).forEach((p) => {
      const title = (D.people.find((x) => x.name === p.name && x.title) || {}).title;
      add({ group: "People", title: p.name, sub: [p.owns && `Business process owner · ${ownsLabel(p)}`, title, D.groups[p.group].name].filter(Boolean)[0], icon: "i-people", tone: "ink", href: url("about", "people"), keys: [p.owns, title].filter(Boolean).join(" ") });
    });
    if (!D.pages.find((p) => p.key === "start").parked) D.glossary.forEach((g) => add({ group: "Glossary", title: `${g.term}: ${g.full}`, sub: g.def, icon: "i-bulb", tone: "peach", href: url("start", "glossary") }));
    D.posts.filter((p) => !p.archive).forEach((p) => add({ group: "News", title: p.title, sub: `${fmtDate(p.date)} · ${D.postKinds[p.kind].one}`, icon: D.postKinds[p.kind].icon, tone: "violet", href: postUrl(p) || url("news") }));
    return items;
  }
  const GROUP_ORDER = ["Actions", "Pages", "Procedure guides", "Business areas", "Library", "FAQs", "People", "Glossary", "News"];
  function search(q) {
    INDEX = INDEX || buildIndex();
    q = q.trim().toLowerCase();
    if (!q) return INDEX.filter((x) => x.group === "Actions" || x.group === "Pages");
    const terms = q.split(/\s+/);
    return INDEX.map((x) => {
      let s = 0;
      for (const t of terms) {
        const i = x.words.indexOf(t);
        if (i < 0) return null;
        s += i === 0 ? 6 : x.words[i - 1] === " " ? 4 : 1;
        if (x.title.toLowerCase().includes(t)) s += 3;
      }
      if (x.num && x.num === q) s += 50;
      return { x, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 40).map((r) => r.x);
  }
  function mark(text, q) {
    let h = esc(text);
    q.trim().split(/\s+/).filter((t) => t.length > 1).forEach((t) => { h = h.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>"); });
    return h;
  }
  function palette() {
    const dlg = $("#atlasCmdk"), input = $("#cmdkInput"), list = $("#cmdkList");
    if (!dlg || !dlg.showModal) return;
    let items = [], cur = 0;
    const render = () => {
      const q = input.value;
      items = search(q);
      if (!items.length) { list.innerHTML = `<div class="cmdk-empty">No results for “${esc(q)}”. Try a guide number or a task, or <a data-link="supportForm">ask for help</a>.</div>`; applyLinks(list); return; }
      const byGroup = {};
      items.forEach((x) => (byGroup[x.group] = byGroup[x.group] || []).push(x));
      let n = 0, html = "";
      const ordered = q.trim() ? Object.keys(byGroup) : GROUP_ORDER.filter((g) => byGroup[g]);
      ordered.forEach((g) => {
        html += `<div class="cmdk-group" role="presentation">${esc(g)}</div>`;
        byGroup[g].slice(0, 8).forEach((x) => {
          const ext = x.href && !isInternal(x.href);
          html += `<a class="cmdk-item" role="option" id="cmdk-${n}" data-n="${n}" aria-selected="false" ${x.href ? `href="${esc(x.href)}" target="${ext ? "_blank" : local ? "_self" : REG.linkTarget}"${ext ? ' rel="noopener"' : ""}` : 'aria-disabled="true"'}><span class="tile tone-${x.tone || "sky"}">${icon(x.icon || "i-arrow")}</span><span class="cmdk-txt"><b>${mark(x.title, q)}</b><small>${esc(x.sub || "")}</small></span>${icon(ext ? "i-external" : "i-arrow", "ic sm cmdk-go")}</a>`;
          n++;
        });
      });
      list.innerHTML = html;
      cur = 0;
      hi();
    };
    const opts = () => $$(".cmdk-item", list);
    const hi = () => { opts().forEach((o, i) => o.setAttribute("aria-selected", i === cur)); const o = opts()[cur]; if (o) { input.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); } };
    const open = () => { if (dlg.open) return; input.value = ""; render(); dlg.showModal(); input.focus(); };
    $$("[data-cmdk]").forEach((b) => b.addEventListener("click", open));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : open(); }
      else if (e.key === "/" && !dlg.open && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    });
    input.addEventListener("input", render);
    input.addEventListener("keydown", (e) => {
      const n = opts().length;
      if (e.key === "ArrowDown") { e.preventDefault(); cur = (cur + 1) % n; hi(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cur = (cur - 1 + n) % n; hi(); }
      else if (e.key === "Enter") { const o = opts()[cur]; if (o && o.href) { e.preventDefault(); o.click(); dlg.close(); } }
    });
    list.addEventListener("pointermove", (e) => { const o = e.target.closest(".cmdk-item"); if (o && +o.dataset.n !== cur) { cur = +o.dataset.n; hi(); } });
    list.addEventListener("click", (e) => { if (e.target.closest(".cmdk-item")) setTimeout(() => dlg.close(), 0); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }
  // Open the palette with text already in it (for hero search boxes on pages)
  function openSearch(q) {
    const dlg = $("#atlasCmdk"), input = $("#cmdkInput");
    if (!dlg) return;
    $("[data-cmdk]").click();
    input.value = q || "";
    input.dispatchEvent(new Event("input"));
  }

  /* ---------- Clear button on search boxes ----------
     Every search box in a .field gets an "x" once something is typed. It empties the box, sends an input event
     so the page resets its results, and puts focus back in the box. Escape does the same. */
  function clearers() {
    const sync = () => $$(".field.has-clear").forEach((f) => f.classList.toggle("is-filled", !!$("input", f).value));
    $$('.field input[type="search"]').forEach((input) => {
      const field = input.closest(".field");
      if (field.classList.contains("has-clear")) return;
      field.classList.add("has-clear");
      const b = document.createElement("button");
      b.type = "button"; b.className = "field-clear"; b.setAttribute("aria-label", "Clear the search");
      b.innerHTML = icon("i-close", "ic sm");
      b.addEventListener("click", (e) => { e.preventDefault(); input.value = ""; input.dispatchEvent(new Event("input", { bubbles: true })); sync(); input.focus(); });
      input.after(b);
      input.addEventListener("input", sync);
      input.addEventListener("keydown", (e) => { if (e.key === "Escape" && input.value) { e.stopPropagation(); b.click(); } });
    });
    // Pages also fill or empty a box from code (chips, filters): check again after any click
    document.addEventListener("click", () => setTimeout(sync, 0));
    sync();
  }

  /* ---------- Marquees you can scroll ----------
     A moving row of cards (.marquee holding a .marquee-track of one set plus its hidden copies) that people can
     also scroll by hand: trackpad, Shift + wheel, swipe, or click and drag with a mouse. The script moves the row
     by scrolling it, so a hand scroll simply takes over; the row pauses while you hover, focus a card or scroll,
     then carries on from wherever you left it, and wraps round in either direction so it never runs out.
     Decorative rows (aria-hidden) and reduced motion keep the CSS behaviour. */
  function marquees(root = document) {
    if (reduced) return;
    $$(".marquee:not([aria-hidden]):not(.is-js)", root).forEach((el) => {
      const track = $(".marquee-track", el);
      if (!track) return;
      el.classList.add("is-js");
      const dir = el.classList.contains("reverse") ? -1 : 1;
      const w = track.scrollWidth / 2 + 6; // one set plus the gap before its copy
      // One more hidden copy of the set, so there's a full set to scroll into on either side: the row sits in
      // the middle copy and jumps back by exactly one set (which looks the same) when it drifts out of it
      const kids = Array.from(track.children), half = kids.length / 2;
      kids.slice(half).forEach((k) => track.appendChild(k.cloneNode(true)));
      const loop = () => w;
      const dur = parseFloat(getComputedStyle(el).getPropertyValue("--dur")) || 40;
      let pos = w, last = 0, set = -1, hold = 0, over = false, drag = null;
      const wrap = () => { if (pos < w) pos += w; else if (pos >= 2 * w) pos -= w; };
      const put = () => { wrap(); el.scrollLeft = pos; set = el.scrollLeft; };
      const pause = (ms) => { hold = Math.max(hold, performance.now() + ms); };
      put();
      el.addEventListener("scroll", () => {
        if (Math.abs(el.scrollLeft - set) < 2) return; // our own move
        // A hand scroll: follow it, and move back to the middle copy once it stops (in tick)
        pos = el.scrollLeft; set = el.scrollLeft; pause(1500);
      }, { passive: true });
      el.addEventListener("mouseenter", () => (over = true));
      el.addEventListener("mouseleave", () => { over = false; pause(400); });
      // Click and drag with a mouse; a drag doesn't count as a click on the card under it
      el.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: el.scrollLeft, moved: false }; });
      addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 5) drag.moved = true;
        if (drag.moved) { el.classList.add("is-dragging"); el.scrollLeft = drag.left - dx; }
      });
      addEventListener("pointerup", () => { if (drag && drag.moved) { el.dataset.dragged = "1"; setTimeout(() => delete el.dataset.dragged, 0); } drag = null; el.classList.remove("is-dragging"); });
      el.addEventListener("click", (e) => { if (el.dataset.dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
      el.addEventListener("dragstart", (e) => e.preventDefault());
      const tick = (t) => {
        if (!el.isConnected) return;
        const dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
        last = t;
        if (!over && !drag && t > hold && !el.querySelector(":focus-visible")) { pos += (dir * loop() * dt) / dur; put(); }
        else if (!drag && t > hold && (pos < w || pos >= 2 * w)) put(); // back to the middle copy once a hand scroll stops
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Init ---------- */
  function refresh(root = document) { applyLinks(root); keepLastWordsTogether(root); reveal(root); marquees(root); }
  function init() {
    shell();
    notices();
    $$("svg[data-contours]").forEach((s) => contours(s, +s.dataset.contours || 1, { peaks: +s.dataset.peaks || 3 }));
    palette();
    clearers();
    refresh(document);
    if (missing.size && (local || /debug-links/.test(location.hash))) console.info("Atlas: links not set yet:", Array.from(missing).join(", "));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else setTimeout(init, 0);

  return { REG, D, $, $$, esc, icon, url, pgUrl, postUrl, personUrl, areaLabel, ownsLabel, isInternal, applyLinks, refresh, marquees, prose, keepLastWordsTogether, reveal, roll, contours, store, fmtDate, today, initials, toast, tabs, seg, openSearch, page, reduced, local, missing };
})();
