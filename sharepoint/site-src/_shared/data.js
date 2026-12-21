/* =====================================================================
   ATLAS_DATA: the shared content every Atlas page reads.
   One copy, so a guide, a person or a post changes in one place.
   Sources are named next to each block. Anything marked verify: true
   must be checked on the site before publishing (see docs/site/CONTENT-REGISTER.md).
   ===================================================================== */
window.ATLAS_DATA = (function () {
  "use strict";

  /* ---------- The six pages, in navigation order ----------
     sheet: the page's plate number in the atlas. accent: its colour (see DESIGN.md). */
  const pages = [
    { key: "home", sheet: "01", nav: "Home", title: "Atlas Program Home", accent: "cobalt", icon: "i-globe", blurb: "News, status and the way in to everything Atlas." },
    { key: "start", parked: true, sheet: "02", nav: "Getting started", title: "Getting started", accent: "peach", icon: "i-flag", blurb: "Your first steps in D365, one at a time, with nothing you don’t need yet." },
    { key: "training", sheet: "03", nav: "Training", title: "Atlas Training Hub", accent: "peach", icon: "i-book", blurb: "Every procedure guide, quick reference guide, recording and template." },
    { key: "support", sheet: "04", nav: "Support", title: "Atlas Support Hub", accent: "lime", icon: "i-support", blurb: "Get help with D365: AVA, FAQs, the support form and who to ask." },
    { key: "news", sheet: "05", nav: "News", title: "Atlas News", accent: "violet", icon: "i-bell", blurb: "Outages, process changes, go-lives and releases." },
    { key: "about", sheet: "06", nav: "About", title: "About Atlas", accent: "ink", icon: "i-people", blurb: "The program, its story so far and the people behind it." }
  ];

  /* ---------- Business areas and their procedure guides ----------
     Source: the Atlas Training Hub (sharepoint/src/atlas-training-hub.html), matching the
     D365 Procedure Guides library. pill: [background, text], each at 4.5:1 or more. */
  const areas = {
    o2c: { name: "Order to Cash", code: "O2C", icon: "i-wallet", pill: ["#498208", "#ffffff"], bpo: ["Christopher Clarke"], blurb: "Customers, invoices, payments and collections." },
    p2p: { name: "Procure to Pay", code: "P2P", icon: "i-receipt", pill: ["#c74f10", "#ffffff"], bpo: ["Ghada Boulos"], blurb: "Vendors, vendor invoices and payments." },
    proc: { name: "Procurement", code: "Proc.", icon: "i-cart", pill: ["#9e6c00", "#ffffff"], bpo: ["Wayne Louys", "Ghada Boulos"], blurb: "Purchase requisitions, agreements and RLPOs." },
    rcti: { name: "RCTI", code: "RCTI", icon: "i-handshake", pill: ["#ffebc0", "#7f5f1a"], bpo: ["Christopher Clarke", "Ghada Boulos"], blurb: "Recipient-created tax invoices and netting." },
    r2r: { name: "Record to Report", code: "R2R", icon: "i-chart", pill: ["#d5e7f5", "#0068b8"], bpo: ["Sarah Ge", "Joe Turner"], blurb: "The ledger, intercompany, month end, reporting and fixed assets." },
    tax: { name: "Tax", code: "Tax", icon: "i-landmark", pill: ["#a4262c", "#ffffff"], bpo: ["Gareth Kirkby", "Eric Yuen"], blurb: "Direct and indirect tax in D365." }
  };

  // [guide number, area, title, file name when it isn't "<number>-<title> PG.pdf"]
  const pgs = [
    ["200", "o2c", "Customer Onboarding and Maintenance"],
    ["210", "o2c", "Customer Invoices"],
    ["211", "o2c", "Subscription Billing"],
    ["220", "o2c", "Customer Payments"],
    ["230", "o2c", "Collections"],
    ["240", "o2c", "Direct Debit"],
    ["260", "o2c", "O2C Getting Started"],
    ["300", "p2p", "Vendor Onboarding and Maintenance"],
    ["310", "p2p", "Vendor Invoices"],
    ["320", "p2p", "Vendor Payments"],
    ["340", "proc", "Procurement (Purchase Requisitions)"],
    ["350", "proc", "Procurement (Purchase Agreements)"],
    ["360", "proc", "Purchase Order Amendments and Maintenance"],
    ["361", "proc", "RLPO (Reverse-Logic POs)"],
    ["398", "rcti", "RCTI and RCI"],
    ["399", "rcti", "Customer and Supplier Netting"],
    ["400", "r2r", "General Ledger Reports"],
    ["402", "r2r", "Daily General Journal"],
    ["406", "r2r", "Ledger Settlement"],
    ["410", "r2r", "Bank Reconciliation"],
    ["420", "r2r", "Intercompany Accounting & Reconciliation"],
    ["421", "r2r", "Intercompany Recharge"],
    ["422", "r2r", "Intercompany Settlement"],
    ["430", "r2r", "Month-End Accruals"],
    ["431", "r2r", "Prepaid Expense and Deferral Process", "431-Prepaid Expense and Deferral Process.pdf"],
    ["432", "r2r", "Deferred Revenue Accounting"],
    ["433", "r2r", "Foreign Currency Revaluation"],
    ["434", "r2r", "Reporting Currency Adjustment Journal (RCAJ)"],
    ["440", "r2r", "Payroll Accounting"],
    ["450", "r2r", "Financial Reporting"],
    ["460", "r2r", "Tangible Fixed Assets"],
    ["461", "r2r", "Intangible Fixed Assets"],
    ["462", "r2r", "Asset Leasing"],
    ["463", "r2r", "Capital Development"],
    ["500", "tax", "Tax"]
  ].map(([num, area, title, file]) => ({ num, area, title, file: file || `${num}-${title} PG.pdf` }));

  // The guides a new starter in each area should open first (Getting started, "Your area in three guides").
  // A first pick for review: business process owners confirm each list.
  const starterGuides = {
    o2c: ["200", "210", "220"],
    p2p: ["300", "310", "320"],
    proc: ["340", "350", "361"],
    rcti: ["398", "399", "320"],
    r2r: ["402", "430", "450"],
    tax: ["500", "310", "210"]
  };

  /* ---------- Other library collections ----------
     Item names inside these folders aren't in the audit, so pages link to the folder.
     count: items in the folder at the 15 Dec 2026 audit. */
  const collections = [
    { key: "procedureGuides", name: "Procedure guides", short: "PG", icon: "i-book", tone: "peach", count: 36, blurb: "Step-by-step instructions for each D365 task, one guide per process." },
    { key: "quickReference", name: "Quick reference guides", short: "QRG", icon: "i-file-text", tone: "violet", count: 14, blurb: "One-page summaries to keep beside you while you work." },
    { key: "recordings", name: "Training recordings", short: "Video", icon: "i-video", tone: "sky", count: 2, blurb: "Recorded sessions for a refresher, or a live session you missed." },
    { key: "templates", name: "Templates", short: "Template", icon: "i-sheet", tone: "mint", count: 8, blurb: "The current upload templates, so nobody works from an old copy." },
    { key: "simulations", name: "Simulations", short: "Sim", icon: "i-pointer", tone: "cobalt", count: 1, blurb: "Click-through practice of a D365 task, with no risk to real data." }
  ];

  // Everyone working in D365, for the Home stats: shown as "200+".
  const d365Users = 200;

  /* ---------- Project status: countries live on D365 ----------
     Source: the program's "Delivered" summary (December 2026): New Zealand Feb 2025, United Kingdom Jul 2025,
     Australia Apr 2026, Finland and South Africa Oct 2026; plus "D365 is Live for Australia" (1 Apr 2026) and
     "D365 is Live for Finland and South Africa" (23 Oct 2026). live: the go-live month (YYYY-MM), shown as month and
     year only. Listed in go-live order. entities: legal entities implemented, from Mark Dunham's Atlas update to the
     CFO (December 2026): 2 NZ + 6 UK + 17 AU + 1 FI + 1 ZA = 27.
     entityList: each D365 legal entity's code and name, with its CargoWise One codes (cw on the country says whether
     those codes are CargoWise One branches or ledgers). From the Training Hub POC (Wilson Yan's Teams message,
     11 Feb 2026, and the go-live posts). They cover fewer entities than Mark's counts (NZ 1 of 2, UK 1 of 6,
     AU 14 of 17): the pop-up says so until the full lists are added.
     ledgers: from Mark's Deployment journey slide: NZ 3, UK 9, AU 24 and 2 for Wave 1 (taken as one each for Finland
     and South Africa) = 38. Shown with a Placeholder badge until confirmed. Confirmed information only: Mark Dunham endorses status content before it
     changes. iso/lon/lat place each country on the globe (ISO 3166 numeric, as world-atlas uses). */
  const countries = [
    { name: "New Zealand", code: "NZ", iso: "554", lon: 174.76, lat: -36.85, live: "2025-02", entities: 2, ledgers: 3, note: "The first country live, as a pilot.",
      entityList: [{ code: "111A", name: "WiseTech Global (NZ) Ltd" }, { code: "230A", name: "Matchbox Exchange Limited" }] },
    { name: "United Kingdom", code: "GB", iso: "826", lon: -0.13, lat: 51.51, live: "2025-07", entities: 6, ledgers: 9, note: "The second pilot, after New Zealand.",
      entityList: [
      { code: "115A", name: "WiseTech Global (UK) Ltd" },
      { code: "156A", name: "Pierbridge Limited" },
      { code: "176A", name: "WiseTech Global (International) Ltd" },
      { code: "202A", name: "Bolero International Limited" },
      { code: "203A", name: "Bolero.net Limited" },
      { code: "209A", name: "Shipamax Ltd" }
    ] },
    { name: "Australia", code: "AU", iso: "036", lon: 149.13, lat: -35.28, live: "2026-04", entities: 17, ledgers: 24, note: "All Australian ledgers, apart from Containerchain AU and CCES.", cw: "branch",
      entityList: [
      { code: "100A", name: "WiseTech Global Limited", cw: "A70" },
      { code: "101A", name: "WiseTech Global (Australia) Pty Ltd", cw: "A71, A72, A73, A74, A79, A93, A94" },
      { code: "102A", name: "WiseTech Global (Licensing) Pty Ltd", cw: "A76" },
      { code: "104A", name: "WiseTech Global Trading Pty Ltd", cw: "A75" },
      { code: "105A", name: "Employee share trust", cw: "EST" },
      { code: "171A", name: "WiseTech Global (Financing) Pty Ltd", cw: "A77" },
      { code: "172A", name: "WiseTech Global (Europe) Holdings Pty Ltd", cw: "AUJ" },
      { code: "173A", name: "WiseTech Academy Pty Ltd", cw: "A78" },
      { code: "174A", name: "WiseTech Global Holdings Pty Ltd", cw: "AUR" },
      { code: "175A", name: "WiseTech Global (Holdings 2) Pty Ltd", cw: "AUT" },
      { code: "182B", name: "Container Chain Unit Trust" },
      { code: "184A", name: "Containerchain Australia Pty Ltd" },
      { code: "229A", name: "MatchBox Exchange Pty Ltd", cw: "AUY" },
      { code: "236A", name: "WiseTech Global (Holdings 3) Pty Ltd", cw: "A80" },
      { code: "237A", name: "B S M Logistics Pty Ltd", cw: "A91" },
      { code: "238A", name: "B S M Global Pty Ltd", cw: "A92" }
    ] },
    { name: "Finland", code: "FI", iso: "246", lon: 24.94, lat: 60.17, live: "2026-10", entities: 1, ledgers: 1, note: "Wave 1, with South Africa.", cw: "ledger",
      entityList: [{ code: "234A", name: "Aktiv Data Oy Ab", cw: "FI1" }] },
    { name: "South Africa", code: "ZA", iso: "710", lon: 28.05, lat: -26.2, live: "2026-10", entities: 1, ledgers: 1, note: "Wave 1, with Finland.", cw: "ledger",
      entityList: [{ code: "112A", name: "Wisetechglobal (Pty) Ltd", cw: "SDT, ZA8" }] }
  ];
  // What's next: the countries targeted for the next rollouts, from Mark Dunham's Atlas update to the CFO
  // (December 2026). They're a target, not live: shown as dashed outlines on the globe and marked "Next". wave: Wave 2
  // or Wave 3, from the Deployment journey slide. No dates are shown, so the site doesn't commit to one that may move.
  const next = {
    countries: [
      { name: "Sweden", code: "SE", wave: "Wave 2", iso: "752", lon: 18.07, lat: 59.33 },
      { name: "Netherlands", the: true, code: "NL", wave: "Wave 2", iso: "528", lon: 4.9, lat: 52.37 },
      { name: "Belgium", code: "BE", wave: "Wave 2", iso: "056", lon: 4.35, lat: 50.85 },
      { name: "Switzerland", code: "CH", wave: "Wave 3", iso: "756", lon: 7.45, lat: 46.95 },
      { name: "Italy", code: "IT", wave: "Wave 3", iso: "380", lon: 12.5, lat: 41.9 },
      { name: "France", code: "FR", wave: "Wave 3", iso: "250", lon: 2.35, lat: 48.86 },
      { name: "Spain", code: "ES", wave: "Wave 3", iso: "724", lon: -3.7, lat: 40.42 }
    ]
  };
  const hub = { lon: 151.21, lat: -33.87, label: "WiseTech Global" };
  const statusUpdated = "2026-12-16";
  const whatsNext = "The Atlas Program is moving into acceleration mode for the remaining countries. Plans for the next rollouts are still being finalised.";

  /* ---------- Milestones (About Atlas): confirmed dates only ---------- */
  const milestones = [
    { when: "2025-02", label: "Feb 2025", title: "New Zealand goes live", text: "The first country on D365, as the pilot.", kind: "pilot" },
    { when: "2025-07", label: "Jul 2025", title: "The United Kingdom goes live", text: "The second pilot, building on New Zealand.", kind: "pilot" },
    { when: "2025-08", label: "Aug 2025", title: "Communications go live", text: "Regular Atlas updates start, from outages to process changes.", kind: "comms" },
    { when: "2025-12", label: "Dec 2025", title: "A new home for Atlas", text: "The Atlas SharePoint site becomes the one place for D365 help.", kind: "site" },
    { when: "2026-04", label: "Apr 2026", title: "Australia goes live", text: "All Australian ledgers move to D365, apart from Containerchain AU and CCES.", kind: "live" },
    { when: "2026-10", label: "Oct 2026", title: "Wave 1: Finland and South Africa", text: "Finance and procure-to-pay for both entities move to D365.", kind: "live" },
    { when: "next", label: "Next", title: "Acceleration mode", text: "The Atlas Program is moving into acceleration mode for the remaining countries. Plans for the next rollouts are still being finalised.", kind: "next" }
  ];

  /* ---------- People ----------
     Source: the current Atlas Program Home (audit, 15 Dec 2026), names as typed there, with two corrections to
     confirm: Mark Dunham and Gareth Kirkby are confirmed by their work emails ("Mark Durham" and "Gareth Kirby"
     on the old page were typos). photo: a file in sharepoint/images/bpo. Titles aren't on the old page,
     so they're left out until confirmed.
     ownsCode: the short code shown after the area they own, such as Order to Cash (O2C).
     oid + mail: the person's Microsoft Entra object ID and work email. With both, "Find in the directory" opens
     people search filtered to that person, profile card first (Atlas.personUrl). To find them: in SharePoint people
     search, pick the person from the suggestions so their filter chip shows, then copy the address: its pp value
     is <oid>@<tenant>|<email>. Without them, the link is left out (a name search finds nothing useful). */
  const people = [
    { name: "Jeff Howard", group: "sponsor", photo: "jeff-howard", title: "Chief Financial Officer", mail: "Jeff.Howard@wisetechglobal.com", oid: "794c7890-a290-4260-8c2e-57e6b1afd909" },
    // Program leadership team (PLT), from Mark Dunham (Dec 2026): Mark, Jun, Ken, Adam, Nikhil and Kaustubh
    { name: "Mark Dunham", group: "leadership", title: "Atlas, Program Manager", photo: "mark-dunham", role: "Rollout contact, endorses project status", mail: "Mark.Dunham@wisetechglobal.com", oid: "ba668442-77ee-4589-bc5f-2d4b33724cc1" },
    { name: "Jun Hung Lee", group: "leadership", title: "Group Finance Systems Lead", photo: "jun-hung-lee", role: "Rollout contact", mail: "Jun.Lee@wisetechglobal.com", oid: "5cd0b224-c6b8-4fcc-9624-4961ca92b2e4" },
    { name: "Ken Lee", group: "leadership", title: "Finance Transformation Leader", photo: "ken-lee", mail: "Ken.Lee@wisetechglobal.com", oid: "91a6242e-38d6-46f0-872b-dbeb638d9977" },
    { name: "Adam Buckle", group: "leadership", title: "Senior Finance Reporting System Manager", photo: "adam-buckle", mail: "Adam.Buckle@wisetechglobal.com", oid: "a11a02d3-edb3-4fe8-9696-4d8a2366b3f0" },
    { name: "Nikhil Sehgal", group: "leadership", title: "Atlas, Release Manager", photo: "nikhil-sehgal", role: "Signs off rollout communications", mail: "Nikhil.Sehgal@wisetechglobal.com", oid: "94609b28-8659-45ce-b9ad-1a28e18abb2e" },
    { name: "Kaustubh Phatak", group: "leadership", photo: "kaustubh-phatak", title: "Senior Product Manager", mail: "Kaustubh.Phatak@wisetechglobal.com", oid: "c2faab8b-3ec7-4de3-8041-b5c3043220f1" },
    // Program team and BAU Support: from Mark Dunham's Atlas org chart (Dec 2026). Updated chart (Dec 2026); vacancies are left out. Directory IDs, emails and photos to come.
    { name: "Jun Hung Lee", group: "program", title: "Group Finance Systems Lead" },
    { name: "Ken Lee", group: "program", title: "Finance Transformation Leader" },
    { name: "Robie Cochon", group: "program", photo: "robie-cochon", title: "Accounting Transformation Manager", mail: "robie.cochon@wisetechglobal.com", oid: "be67643c-cfc0-426e-9884-520a09e3e320" },
    { name: "April Pei", group: "program", title: "ERP implementation finance leader", mail: "April.Pei@wisetechglobal.com", oid: "ce570542-2a6c-44b8-83ac-729c741a703a" },
    { name: "Jo Shua Ooi", group: "program", photo: "jo-shua-ooi", title: "Senior Transformation Analyst - O2C", mail: "JoShua.Ooi@wisetechglobal.com", oid: "199ea517-9c6f-410e-8dc0-de9e6396596b" },
    { name: "Taran Crowley-Sweet", group: "program", title: "Accounting Process & Simplification Leader", mail: "Taran.Crowley@wisetechglobal.com", oid: "88ea047e-e77a-4f59-978a-947f81485afb" },
    { name: "Mark Dunham", group: "program", title: "Atlas, Program Manager" },
    { name: "Sally Vukoja", group: "program", title: "Atlas, Program Coordinator", photo: "sally-vukoja", mail: "Sally.Vukoja@wisetechglobal.com", oid: "2767fdb8-5cdb-4cf6-b8ce-d6e21a9b664f" },
    { name: "Daniel Moreira", group: "program", photo: "daniel-moreira", title: "Atlas, Instructional Designer", mail: "Daniel.Moreira@wisetechglobal.com", oid: "226edc54-bb47-4177-b461-d1bdb3b96cff" },
    { name: "Neil Werry", group: "program", title: "Atlas, Data Lead", mail: "Neil.Werry@wisetechglobal.com", oid: "2630f47f-06bb-417f-92b2-bfb4fe27390b" },
    { name: "Caroline Kirk", group: "program", photo: "caroline-kirk", title: "Atlas, Business Analyst", mail: "Caroline.Kirk@wisetechglobal.com", oid: "570a57a5-ea09-46d9-9887-7ec7b5c15991" },
    { name: "Chris Spiropoulos", group: "program", title: "Atlas, Functional Consultant Lead", photo: "chris-spiropoulos", mail: "Chris.Spiropoulos@wisetechglobal.com", oid: "e20bdc70-675e-4f1f-a74a-d6baa220c229" },
    { name: "Ibrar Muhammad", group: "program", photo: "ibrar-muhammad", title: "Atlas, Functional Consultant", mail: "Ibrar.Muhammad@wisetechglobal.com", oid: "9c944730-c227-4b60-b605-644475dd82f2" },
    { name: "Kuldeep Shrotriya", group: "program", title: "Atlas, Functional Consultant", mail: "Kuldeep.Shrotriya@wisetechglobal.com", oid: "0598033a-527b-4eb5-845a-622ee65a937b" },
    { name: "Trent Walsh", group: "program", title: "Atlas, Senior Microsoft Engineer", mail: "Trent.Walsh@wisetechglobal.com", oid: "24dd966b-bad7-4683-84d6-4371b4f914b7" },
    { name: "Anwer Ali", group: "program", title: "Atlas, Functional Engineer", mail: "Anwer.Ali@wisetechglobal.com", oid: "5fa7b29a-0631-465c-80c0-2ff4ea2efaae" },
    { name: "Nikhil Sehgal", group: "program", title: "Atlas, Release Manager" },
    { name: "Kritica Bahuguna", group: "program", photo: "kritica-bahuguna", title: "Atlas, Functional Tester", mail: "Kritica.Bahuguna@wisetechglobal.com", oid: "518840b6-fa7d-4cd3-acee-1a79729f2056" },
    { name: "Navneet Kaur", group: "program", title: "Atlas, Functional Tester", mail: "Navneet.Kaur@wisetechglobal.com", oid: "2d3d5b3a-cb6a-4249-92bc-0ca0d6c41194" },
    { name: "Praneeth Gandra", group: "program", title: "Functional Tester", mail: "Praneeth.Gandra@wisetechglobal.com", oid: "eaa2afda-669a-4b64-9580-38ec564e1664" },
    { name: "Jerry Lui", group: "bau", title: "Microsoft D365 F&O Team Lead", photo: "jerry-lui", mail: "Jerry.Lui@wisetechglobal.com", oid: "b71e5eab-cb50-48cc-af37-a3a40ec63ed0" },
    { name: "Tony Chen", group: "bau", photo: "tony-chen", title: "Systems Accountant", mail: "Tony.Chen@wisetechglobal.com", oid: "9ec6ac8a-d0e4-4c0a-9369-f07e125e60e4" },
    { name: "Shabnam Motani", group: "bau", photo: "shabnam-motani", title: "D365 Functional Operations Specialist", mail: "Shabnam.Motani@wisetechglobal.com", oid: "a0e9d336-f493-42b7-b922-4b5f6a9e0672" },
    { name: "Chetan Sangale", group: "bau", photo: "chetan-sangale", title: "D365 Technical Operations Specialist", mail: "Chetan.Sangale@wisetechglobal.com", oid: "5e06388a-a076-4417-ad2c-7bb398ef3c6c" },
    { name: "Wilson Yan", group: "bau", photo: "wilson-yan", title: "Functional Consultant", mail: "Wilson.Yan@wisetechglobal.com", oid: "9412d454-5b11-437e-b45d-8fdddf65c6db" },
    { name: "Tiffany Han", group: "bpo", title: "Head of Financial Planning & Analysis", photo: "tiffany-han", owns: "Plan to Analyse", ownsCode: "P2A", mail: "Tiffany.Han@wisetechglobal.com", oid: "e2b5efbf-8c39-4f11-add9-17af9bd41664" },
    { name: "Joe Turner", group: "bpo", title: "Acting Corporate Accounting Manager", owns: "Record to Report", ownsCode: "R2R", areas: ["r2r"], photo: "joe-turner", mail: "Joe.Turner@wisetechglobal.com", oid: "74d32cd7-5a1c-404e-87bf-00bae531d067" },
    { name: "Ghada Boulos", group: "bpo", title: "Accounts Payable Manager", owns: "Procure to Pay", ownsCode: "P2P", areas: ["p2p", "proc", "rcti"], photo: "ghada-boulos", mail: "Ghada.Boulos@wisetechglobal.com", oid: "b3b63ff3-442d-4db6-886f-29ca626af634" },
    { name: "Sarah Ge", group: "bpo", title: "Acting Group Accounting Manager", owns: "Record to Report", ownsCode: "R2R", areas: ["r2r"], photo: "sarah-ge", mail: "Sarah.Ge@wisetechglobal.com", oid: "108cdb4e-041b-4c34-ab01-a31e9aca0443" },
    { name: "Christopher Clarke", group: "bpo", title: "Group Billing and Credit Manager", owns: "Order to Cash", ownsCode: "O2C", areas: ["o2c", "rcti"], photo: "christopher-clarke", mail: "Christopher.Clarke@wisetechglobal.com", oid: "d9728d2d-775d-4b11-841f-9e1a2797e0a7" },
    { name: "Wayne Louys", group: "bpo", title: "Procurement Operations Lead", photo: "wayne-louys", owns: "Procurement", areas: ["proc"], mail: "Wayne.Louys@wisetechglobal.com", oid: "065a84d9-421b-40a0-8bec-ba9d9d2efb56" },
    { name: "Jason Canning", group: "bpo", title: "Treasury Manager & Transformation Lead", photo: "jason-canning", owns: "Treasury", mail: "Jason.Canning@wisetechglobal.com", oid: "942f4199-60d6-4259-be01-4afa72e15d2f" },
    { name: "Eric Yuen", group: "bpo", title: "Tax Manager", owns: "Indirect Tax", areas: ["tax"], photo: "eric-yuen", mail: "Eric.Yuen@wisetechglobal.com", oid: "c5dd1890-3eb4-452a-b36d-7c81749106cf" },
    { name: "Gareth Kirkby", group: "bpo", title: "Global Head of Tax", owns: "Direct Tax", areas: ["tax"], photo: "gareth-kirkby", mail: "Gareth.Kirkby@wisetechglobal.com", oid: "15b390ff-9c7e-4616-8317-3e1f62446212" },
    // The monthly steering committee, shown with the sponsor on About (Mark Dunham's org chart, Dec 2026). Its
    // optional members (Matt Fielder, Imraan Khan) are left out. Zi Chen and David Gunn sit in no other group.
    { name: "Jeff Howard", group: "steerco", title: "Chief Financial Officer" },
    { name: "Zi Chen", group: "steerco", photo: "zi-chen", title: "Group Financial Controller", mail: "Zi.Chen@wisetechglobal.com", oid: "4e67c2e6-f467-4dc5-bef2-a05ef2344d66" },
    { name: "David Gunn", group: "steerco", photo: "david-gunn", title: "Head of Risk and Internal Audit", mail: "David.Gunn@wisetechglobal.com", oid: "b68e196d-db59-48a0-8d50-778c119a8d0b" },
    { name: "Jun Hung Lee", group: "steerco", title: "Group Finance Systems Lead" },
    { name: "Ken Lee", group: "steerco", title: "Finance Transformation Leader" },
    { name: "Adam Buckle", group: "steerco", title: "Senior Finance Reporting System Manager" },
    { name: "Mark Dunham", group: "steerco", title: "Atlas, Program Manager" },
    { name: "Gareth Kirkby", group: "steerco", title: "Global Head of Tax" }
  ];

  const groups = {
    sponsor: { name: "Program sponsorship & Steering Committee", legend: "Sponsorship & Steering Committee", blurb: "Sets the direction and backs the program." },
    steerco: { name: "Steering Committee", blurb: "" },
    leadership: { name: "Leadership team", blurb: "Runs the program day to day." },
    program: { name: "Program team", blurb: "" },
    bau: { name: "BAU Support", blurb: "" },
    bpo: { name: "Business process owners", blurb: "Know each process in D365 best. Ask them how, and why." }
  };

  /* ---------- News posts ----------
     Source: the audit's News Blog and Archive (15 Dec 2026). file: the post's page, under commsCurrent unless
     folder says otherwise. kind: outage | process | golive | release | site. Summaries are written from each
     post's title only: check them against the posts before publishing (verify: true). */
  const posts = [
    { date: "2026-10-23", kind: "golive", title: "D365 is live for Finland and South Africa", summary: "Wave 1 is live: finance and procure-to-pay for both entities now run in D365.", file: "", verify: true },
    { date: "2026-05-05", kind: "release", title: "You'll see a D365 notification", summary: "What the new D365 notification means and what to do when you see it.", file: "Comms Update - 2026-05-05.aspx" },
    { date: "2026-04-20", kind: "outage", title: "D365 offline on 20 April", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2026-04-20.aspx" },
    { date: "2026-04-01", kind: "golive", title: "D365 is live for Australia", summary: "All Australian ledgers now operate in D365, apart from Containerchain AU and CCES.", file: "Comms Update - 2026-04-01.aspx" },
    { date: "2026-03-25", kind: "process", title: "Upcoming changes to purchasing: what you need to know", summary: "How purchasing changes, and what it means for your requests.", file: "Comms Update - 2026-03-25A.aspx", verify: true },
    { date: "2026-03-06", kind: "process", title: "Upcoming changes to our procurement process from 1 April", summary: "The procurement process changes on 1 April. Here's what's different.", file: "Comms Update - 2026-03-06.aspx" },
    { date: "2026-02-20", kind: "release", title: "New Financial Dimension Decision Support Tool", summary: "A guide to choosing the right financial dimensions. AVA now answers these questions too.", file: "Comms Update - 2026-02-20.aspx" },
    { date: "2026-02-16", kind: "outage", title: "D365 offline on 16 February", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2026-02-16.aspx" },
    { date: "2026-01-28", kind: "process", title: "New steps for purchase requisitions and purchase orders", summary: "The updated steps for raising PRs and POs.", file: "Comms Update - 2026-01-28.aspx" },
    { date: "2026-01-27", kind: "outage", title: "D365 offline on 27 January", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2026-01-27.aspx" },
    { date: "2026-01-19", kind: "outage", title: "D365 offline on 19 January", summary: "A planned outage window for D365 maintenance.", file: "Atlas News - 2026-01-12.aspx", folder: "newsPosts", verify: true },
    { date: "2025-12-16", kind: "release", title: "Financial Reporting procedure guide published", summary: "PG 450 Financial Reporting is now in the library.", file: "Comms Update - 2025-12-16.aspx" },
    { date: "2025-12-10", kind: "outage", title: "D365 offline on 10 December", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2025-12-10.aspx" },
    { date: "2025-12-02", kind: "site", title: "A new home for Atlas", summary: "The Atlas SharePoint site becomes the home for D365 help and updates.", file: "Comms Update - 2025-12-02.aspx" },
    { date: "2025-11-28", kind: "outage", title: "Change freeze", summary: "A change freeze for D365 over the period in the post.", file: "Comms Update - 2025-11-28.aspx" },
    { date: "2025-09-29", kind: "outage", title: "D365 offline on 29 September", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2025-09-29.aspx", verify: true },
    { date: "2025-09-23", kind: "golive", title: "Welcome to Atlas: Australian holding companies", summary: "The Australian holding companies join Atlas.", file: "Comms Update - 2025-09-23.aspx", verify: true },
    { date: "2025-08-18", kind: "outage", title: "D365 offline on 18 August", summary: "A planned outage window for D365 maintenance.", file: "Comms Update - 2025-08-18.aspx", verify: true },
    { date: "2025-07-01", kind: "process", title: "UK pilot update", summary: "An update for the UK pilot teams.", file: "Comms Update - 2025-07-01a.aspx", folder: "commsArchive", archive: true, verify: true },
    { date: "2025-07-01", kind: "process", title: "UK pilot update", summary: "An update for the UK pilot teams.", file: "Comms Update - 2025-07-01.aspx", folder: "commsArchive", archive: true, verify: true },
    { date: "2025-06-26", kind: "process", title: "UK pilot update", summary: "An update for the UK pilot teams.", file: "Comms Update - 2025-06-26.aspx", folder: "commsArchive", archive: true, verify: true }
  ];
  // Colours for each kind: --news-<kind> in base.css (tone here is only a fallback for tiles)
  const postKinds = {
    outage: { name: "Outages", one: "Outage", icon: "i-alert", tone: "peach" },
    process: { name: "Process changes", one: "Process change", icon: "i-steps", tone: "sky" },
    golive: { name: "Go-lives", one: "Go-live", icon: "i-globe", tone: "mint" },
    release: { name: "Releases", one: "Release", icon: "i-sparkles", tone: "violet" },
    site: { name: "Site updates", one: "Site update", icon: "i-monitor", tone: "cobalt" }
  };

  /* ---------- Notices: the banner at the top of every page ----------
     Shows from start to end (inclusive, YYYY-MM-DD) on the pages listed (or every page when pages is empty).
     tone: info | warn. The example is outside its dates so it never shows; add #demo-notice to a page's
     address to preview the banner. */
  const notices = [
    { id: "example-outage", start: "2026-01-01", end: "2026-01-02", tone: "warn", pages: [], title: "D365 is offline on Saturday from 8 am to 2 pm AEST", text: "Save your work before then.", link: "news", linkText: "Read the notice" }
  ];

  /* ---------- FAQs ----------
     The General answers come from the Training Hub's support section and the site's own features. The current
     FAQ page's area answers (P2P 7, O2C 5, R2R 3, Tax 2, P2A 5) migrate here after the content refresh, rewritten
     in the present tense (see CONTENT-REGISTER.md). links: [text, data-link key] pairs shown under the answer. */
  const faqs = [
    { q: "Where do I find the guide for my task?", a: "Search the Atlas Training Hub by task, guide number or owner, or pick your business area. Each procedure guide opens as a PDF from the D365 Procedure Guides library.", area: "general", links: [["Open the Training Hub", "training"]] },
    { q: "Who do I ask about how a process works?", a: "The business process owner for that area. Owners are listed with every business area and next to each procedure guide.", area: "general", links: [["See the owners", "about"]] },
    { q: "Something in D365 isn't working", a: "Raise a request with the D365 support form, whether it's a technical problem or a bug. Include what you were doing, the legal entity and a screenshot.", area: "general", links: [["Submit a support request", "supportForm"]] },
    { q: "A procedure guide looks out of date", a: "Report it with the D365 support form. Include the guide number, for example PG 310, and what has changed.", area: "general", links: [["Submit a support request", "supportForm"]] },
    { q: "How do I get access, or change someone's access?", a: "Managers and approvers request access changes with the D365 user maintenance form. It's restricted, so ask your manager if you can't open it.", area: "access", links: [["Open the user maintenance form", "userMaintenanceForm"]] },
    { q: "What's the difference between UAT and Production?", a: "Production is the live system: every transaction you enter there is real. UAT is a practice copy for testing and training, so nothing you do there affects the books.", area: "general", links: [["Open D365 Production", "d365Production"]] },
    { q: "What is AVA, and is it safe to use?", a: "AVA is the Atlas Virtual Assistant, a private chat in Microsoft Teams. She answers only from approved procedure guides, works with your own access, and never changes anything in D365.", area: "ava", links: [["Open AVA in Teams", "ava"]] },
    { q: "Which financial dimensions do I use?", a: "Ask AVA: she walks you through the right dimensions for the transaction. The Financial Dimension Decision Support Tool is being replaced by AVA.", area: "ava", links: [["Ask AVA", "ava"]] },
    { q: "I missed a live training session", a: "Watch the training recordings whenever you need a refresher or missed a session.", area: "training", links: [["Open the recordings", "recordings"]] },
    { q: "Where do I get the current upload template?", a: "Always download templates from the D365 Templates folder, not from email or Teams, so you're working from the current version.", area: "training", links: [["Open the templates", "templates"]] },
    { q: "When is D365 offline?", a: "Planned outages are announced on Atlas News and shown in a banner at the top of every Atlas page while they apply.", area: "general", links: [["See Atlas News", "news"]] },
    { q: "Is my country live on D365?", a: "Australia, New Zealand, the United Kingdom, Finland and South Africa are live. Other countries appear on the Atlas home page once their dates are confirmed.", area: "general", links: [["See project status", "home"]] }
  ];
  const faqTopics = {
    general: "General",
    access: "Access",
    ava: "AVA",
    training: "Training"
  };

  /* ---------- Glossary (Getting started, Support, search) ---------- */
  const glossary = [
    { term: "D365", full: "Microsoft Dynamics 365 Finance and Operations", def: "The finance system WiseTech Global is moving to through the Atlas Program." },
    { term: "Atlas", full: "The Atlas Program", def: "WiseTech Global's program to move finance onto D365, country by country." },
    { term: "Legal entity", full: "Company in D365", def: "Each company has its own code in D365, such as 101A. You choose it before you enter a transaction." },
    { term: "Financial dimensions", full: "Coding on a transaction", def: "Extra coding, such as cost centre, that says where a cost or revenue belongs. AVA helps you choose them." },
    { term: "PR", full: "Purchase requisition", def: "A request to buy something. Once approved, it becomes a purchase order." },
    { term: "PO", full: "Purchase order", def: "The approved order sent to a vendor. Invoices are matched against it." },
    { term: "PG", full: "Procedure guide", def: "Step-by-step instructions for one D365 process, numbered by area: 200s O2C, 300s P2P and Procurement, 400s R2R, 500 Tax." },
    { term: "QRG", full: "Quick reference guide", def: "A short summary of a task to keep beside you while you work." },
    { term: "BPO", full: "Business process owner", def: "The person who knows how a process works in D365 best. Ask them how, and why." },
    { term: "UAT", full: "User acceptance testing", def: "The practice copy of D365. Nothing you enter there is real." },
    { term: "Production", full: "Live D365", def: "The real system. Every transaction you enter here counts." },
    { term: "AVA", full: "Atlas Virtual Assistant", def: "A chat assistant in Microsoft Teams that answers from approved procedure guides." },
    { term: "RCTI", full: "Recipient-created tax invoice", def: "A tax invoice the buyer creates on the supplier's behalf, under an agreement." },
    { term: "RLPO", full: "Reverse-logic purchase order", def: "A purchase order raised after the invoice arrives, for agreed cases only." },
    { term: "Hypercare", full: "Support after go-live", def: "The period just after a country goes live, with extra support on hand." }
  ];

  return { pages, areas, pgs, starterGuides, collections, d365Users, countries, next, hub, statusUpdated, whatsNext, milestones, people, groups, posts, postKinds, notices, faqs, faqTopics, glossary };
})();
