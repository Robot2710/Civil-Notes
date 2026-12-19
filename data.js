// ============================================================
// Civil Engineering Notes — Data File
// ------------------------------------------------------------
// Note အသစ်ထည့်ရန်: အောက်က NOTES array ထဲမှာ object တစ်ခုထည့်ပါ။
//   id       : တစ်ခုတည်းသော identifier (English, no spaces)
//   title    : ခေါင်းစဉ်
//   category : အမျိုးအစား
//   date     : "YYYY-MM-DD"
//   order    : (optional) တူညီသော date များအတွက် အစဉ်နံပါတ်
//   tags     : ["tag1", "tag2"]
//   summary  : ၁–၂ ကြောင်း အကျဉ်းချုပ်
//   detail   : အသေးစိတ် (newline ဖြင့် ခွဲနိုင်သည်)
//   svg      : (optional) inline SVG string
//   image    : (optional) image URL (ဥပမာ "photo1.jpg")
// ============================================================

const CATEGORIES = [
  "စတင်ခြင်း",
  "ခန့်မှန်းခြေ",
  "မြေကြီးနှင့် အုတ်မြစ်",
  "ဖွဲ့စည်းပုံ",
  "ဆောက်လုပ်ရေး"
];

const NOTES = [

{
  id: "sequence-overview",
  title: "အိမ်တစ်လုံးဆောက်ရင် အစဉ်လိုက် လုပ်ရမယ့် အဆင့်များ",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 1,
  tags: ["sequence", "workflow", "overview", "house"],
  summary: "အိမ်တစ်လုံးဆောက်တဲ့အခါ ပထမဆုံးလုပ်ရမယ့်အဆင့်ကနေ လွှဲပြောင်းပေးအပ်တဲ့အထိ အဓိကအဆင့် ၁၆ ဆင့်ကို Phase ၄ ခုနဲ့ ခွဲပြထားတယ်။",
  detail: `၁။ စီမံကိန်းစတင်ခြင်း — site ရွေးချယ်၊ ဘတ်ဂျက်၊ ပိုင်ဆိုင်မှုစာရွက်
၂။ မြေကြီးစစ်ဆေးခြင်း (Soil Investigation) — bearing capacity
၃။ ဒီဇိုင်းနှင့် ပုံစံ (Design & Drawings) — Architectural + Structural + MEP
၄။ ခန့်မှန်းခြေ (Estimation / BOQ) — ကုန်ကျစရိတ်တွက်ချက်
၅။ ဆောက်လုပ်ခွင့် (Building Permit) — စည်ပင်သာယာရုံး
၆။ မျဉ်းကြိုးချခြင်း (Setting Out) — grid line ချ
၇။ တူးခြင်း (Excavation) — footing trench / pit
၈။ အုတ်မြစ် (Foundation) — PC → Footing → (Pile)
၉။ မြေခံထုတ် (Ground Beam / Plinth Beam)
၁၀။ တိုင် (Column)
၁၁။ ထုပ်တန်/ကြမ်းခင်း (Beam & Slab)
၁၂။ နံရံ (Brickwork)
၁၃။ အမိုး (Roof)
၁၄။ အင်္ဂတေ/အချောကိုင် (Plastering & Finishing)
၁၅။ MEP — လျှပ်စစ်၊ ရေပိုက်၊ သန့်စင်
၁၆။ လွှဲပြောင်းပေးအပ်ခြင်း (Handover)`,
  svg: `<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;background:#f9fbfd;border-radius:8px;padding:10px;display:block">
<defs><marker id="ar" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 Z" fill="#0f3d5c"/></marker></defs>
<rect x="20" y="15" width="440" height="120" rx="10" fill="#e6f0f8" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="38" y="42" font-family="Pyidaungsu,sans-serif" font-size="15" font-weight="bold" fill="#0f3d5c">Phase 1 — စီမံကိန်းစတင်ခြင်း (Planning)</text>
<text x="38" y="66" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Site ရွေးချယ်ခြင်း · ဘတ်ဂျက် · ပိုင်ဆိုင်မှုစာရွက်</text>
<text x="38" y="86" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Soil investigation · Design &amp; Drawings</text>
<text x="38" y="106" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Estimation / BOQ · Building Permit</text>
<line x1="240" y1="135" x2="240" y2="162" stroke="#0f3d5c" stroke-width="1.5" marker-end="url(#ar)"/>
<rect x="20" y="170" width="440" height="120" rx="10" fill="#e6f0f8" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="38" y="197" font-family="Pyidaungsu,sans-serif" font-size="15" font-weight="bold" fill="#0f3d5c">Phase 2 — အုတ်မြစ် (Foundation)</text>
<text x="38" y="221" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Setting out (မျဉ်းကြိုးချ) · Excavation (တူး)</text>
<text x="38" y="241" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Lean Concrete (PC) → Footing → Pile</text>
<text x="38" y="261" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Ground Beam / Plinth Beam · Backfilling</text>
<line x1="240" y1="290" x2="240" y2="317" stroke="#0f3d5c" stroke-width="1.5" marker-end="url(#ar)"/>
<rect x="20" y="325" width="440" height="120" rx="10" fill="#e6f0f8" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="38" y="352" font-family="Pyidaungsu,sans-serif" font-size="15" font-weight="bold" fill="#0f3d5c">Phase 3 — ဖွဲ့စည်းပုံ (Structure)</text>
<text x="38" y="376" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• Column (တိုင်) · Beam &amp; Slab</text>
<text x="38" y="396" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• နံရံ (Brickwork)</text>
<line x1="240" y1="445" x2="240" y2="472" stroke="#0f3d5c" stroke-width="1.5" marker-end="url(#ar)"/>
<rect x="20" y="480" width="440" height="120" rx="10" fill="#e6f0f8" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="38" y="507" font-family="Pyidaungsu,sans-serif" font-size="15" font-weight="bold" fill="#0f3d5c">Phase 4 — အချောကိုင် (Finishing)</text>
<text x="38" y="531" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• အမိုး (Roof) · အင်္ဂတေ (Plastering)</text>
<text x="38" y="551" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• ကြမ်းခင်း · အုတ်ကပ် · ဆေးသုတ်</text>
<text x="38" y="571" font-family="Pyidaungsu,sans-serif" font-size="13" fill="#12324a">• MEP · Handover</text>
</svg>`
},

{
  id: "site-selection",
  title: "မြေနေရာရွေးချယ်ခြင်း (Site Selection)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 2,
  tags: ["site", "land", "မြေနေရာ", "planning"],
  summary: "အိမ်ဆောက်ဖို့ မြေနေရာရွေးချယ်တဲ့အခါ စစ်ဆေးရမယ့် အချက်များ။",
  detail: `• ပိုင်ဆိုင်မှုစာရွက်စာတမ်း — ဂရန် / ပိုင်ဆိုင်မှုအထောက်အထား စစ်ဆေးပါ
• မြေအမျိုးအစား — ရွှံ့၊ သဲ၊ ကျောက်စရစ် (soil type က foundation ဒီဇိုင်းကို ဆုံးဖြတ်တယ်)
• ရေမြုပ်နိုင်ခြေ — ရေကြီးရေလျှံ မြေနိမ့်ပိုင်းလား
• လမ်း / ရေမြောင်း / မီးလိုင်း ရောက်ရှိမှု
• ပတ်ဝန်းကျင် — အိမ်နီးချင်း၊ ဆူညံမှု၊ နေရောင်ရမှု
• မြေမျက်နှာပြင် အမြင့်အနိမ့် (level) နှင့် slope
• မြေအောက်ရေမျက်နှာပြင် (water table)
• အနာဂတ် တိုးချဲ့နိုင်မှု (extension)`
},

{
  id: "soil-investigation",
  title: "မြေကြီးစစ်ဆေးခြင်း (Soil Investigation)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 3,
  tags: ["soil", "SPT", "bearing capacity", "test pit"],
  summary: "အုတ်မြစ်ဒီဇိုင်းအတွက် မြေကြီးရဲ့ ခံနိုင်ရည်ကို သိရန် စစ်ဆေးခြင်း။",
  detail: `• Test pit (တွင်းတူး) — ၁.၅–၃ m အနက်၊ မြေအလွှာကြည့် (သာမန်အိမ်အတွက် လုံလောက်)
• Borehole + SPT (Standard Penetration Test) — အကြီးစားအဆောက်အဦအတွက်
• Bearing capacity (q_all) — kN/m² သို့မဟုတ် ton/ft²
• မြေအောက်ရေမျက်နှာပြင် (GWT) အမြင့်
• Lab test — sieve analysis, atterberg limit, compaction test
• ရလဒ်ကို foundation type ရွေးချယ်ရာမှာ သုံး (shallow vs pile)
• Myanmar မှာ သာမန်အိမ်အတွက် test pit + plate load test လုပ်လေ့ရှိ
• မြေပျော့ထူ / ရေမြေနိမ့်ရင် pile လိုနိုင်`
},

{
  id: "design-drawings",
  title: "ဒီဇိုင်းနှင့် ပုံစံများ (Design & Drawings)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 4,
  tags: ["design", "drawing", "plan", "structural", "architectural"],
  summary: "အိမ်မဆောက်ခင် လိုအပ်တဲ့ ပုံစံများ — Architectural, Structural, MEP။",
  detail: `• Architectural — Plan (မြေပုံ), Elevation (မျက်နှာစာ), Section (ဖြတ်ပိုင်း)
• Structural — Foundation plan, Column layout, Beam/Slab layout, Rebar detail
• MEP — Electrical, Plumbing, Sanitary layout
• Scale — 1:100 (plan), 1:50 (detail), 1:20 (connection)
• Title block — project name, drawing no, date, scale
• Grid line (A, B, C / 1, 2, 3) — setting out အတွက်
• Symbol များကို legend ဖြင့် ရှင်းပြထားရမည်
• ဒီဇိုင်းကို engineer / architect နဲ့ အတည်ပြုပါ
• ပုံစံကို site မှာ အလွယ်ဖတ်နိုင်ဖို့ ကြီးကြီးရှင်းရှင်း ရေးပါ`
},

{
  id: "building-permit",
  title: "ဆောက်လုပ်ခွင့်ပြုချက် (Building Permit)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 6,
  tags: ["permit", "စည်ပင်", "legal", "ဆောက်လုပ်ခွင့်"],
  summary: "အိမ်မဆောက်ခင် စည်ပင်သာယာရုံးက ရယူရမယ့် ခွင့်ပြုချက်။",
  detail: `• မြို့နယ်စည်ပင်သာယာရေးအဖွဲ့ (MCDC / YCDC) မှာ လျှောက်ထားရ
• လိုအပ်တဲ့စာရွက် — မြေပိုင်ဆိုင်မှုစာရွက်၊ ပုံစံ (plan, elevation, section)၊ owner ID
• ပုံစံအတည်ပြုချက် — မြို့ပြစီမံကိန်းဌာန
• ဆောက်လုပ်ခွင့်သက်တမ်း — များသောအားဖြင့် ၁ နှစ် (တိုးချဲ့လို့ရ)
• ကန့်သတ်ချက်များ — setback (မြေဝင်း)၊ FAR၊ အမြင့်၊ ခေါင်မိုး
• Permit ရမှ ဆောက်ရမည် — မရရင် ဒဏ်ငွေ / ဖြိုခွဲခံရနိုင်
• Completion certificate — ဆောက်ပြီးရင် တင်ပြရ
• ဆောက်လုပ်ရေးလုပ်ငန်းခွင့် (contractor license) နဲ့ ဆက်စပ်မှု သိထားပါ`
},

{
  id: "estimation-basics",
  title: "ခန့်မှန်းခြေ အခြေခံ (Estimation / BOQ)",
  category: "ခန့်မှန်းခြေ",
  date: "2026-12-19",
  order: 5,
  tags: ["estimation", "BOQ", "quantity", "cost", "take-off"],
  summary: "ဆောက်လုပ်ရေးကုန်ကျစရိတ် ခန့်မှန်းတွက်ချက်နည်း အခြေခံ။",
  detail: `• Quantity take-off — ပစ္စည်းပမာဏ တွက်ချက်ခြင်း
• BOQ (Bill of Quantities) — item, unit, qty, rate, amount
• Unit များ — m³ (ကွန်ကရစ်), m² (အင်္ဂတေ/ကြမ်းခင်း), kg (သံချောင်း), no. (အုတ်/တံခါး)
• Concrete ratio — 1:2:4 (M15/20), 1:1.5:3 (M20/25), 1:3:6 (mass)
• Cement 1 bag = 50 kg ≈ 0.035 m³
• သံချောင်း — D10 = 0.617 kg/m, D12 = 0.888, D16 = 1.579, D20 = 2.466
• Labor & material rate — ဒေသိယဈေးနှုန်း
• Contingency — 5–10%
• Profit & overhead — 10–15%
• Estimate အမျိုးအစား — approximate, detailed, revised`
},

{
  id: "setting-out",
  title: "မျဉ်းကြိုးချခြင်း (Setting Out)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 7,
  tags: ["setting out", "layout", "grid", "မျဉ်းကြိုး"],
  summary: "ပုံစံထဲက grid line တွေကို မြေပေါ်မှာ တိကျစွာ ချမှတ်ခြင်း။",
  detail: `• Benchmark — အမြင့်အနိမ့် ရည်ညွှန်းမှတ် (level)
• Grid line — A, B, C / 1, 2, 3 (structural drawing အတိုင်း)
• Peg / stake — သစ်တိုင် / သံချောင်း ထူပြီး မျဉ်းကြိုးတင်း
• 3-4-5 method — အဂ္ဂလ (90°) စစ်ရန်
• Offset line — အုတ်မြစ်တူးရာမှာ နံရံအထူ + working space ထည့်
• Survey instrument — theodolite, total station (အကြီးစားလုပ်ငန်း)
• မျဉ်းကြိုးကို မတော်တဆ ရွှေ့မသွားအောင် ထိန်းသိမ်း
• Column center line ကို မြေပေါ်မှာ မှတ်ထား
• မြေမျက်နှာပြင် ညီညာမှုကို level နဲ့ စစ်`
},

{
  id: "excavation",
  title: "တူးခြင်း (Excavation)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 8,
  tags: ["excavation", "တူး", "earthwork", "trench"],
  summary: "အုတ်မြစ်အတွက် မြေတူးခြင်း — footing trench / pit။",
  detail: `• Footing pit — footing size + working space (ပတ်လည် 150–300 mm)
• Trench — ground beam / plinth beam အတွက်
• အနက် — design အတိုင်း (GWT အောက်ဆိုရင် dewatering လို)
• Slope — မြေပျော့ရင် slope ပေး (1:0.5 စသည်) / shoring ထောက်
• မြေကြီးကို ပုံ — ပြန်ဖို့ (backfill) နဲ့ သယ်ထုတ်ရန် ခွဲ
• ရေစီးရေလာ — ရေမဝင်အောင် channel / ditch
• Safety — နံရံပြိုကျနိုင်ခြေ၊ လူကျဆင်းနိုင်ခြေ
• အုတ်မြစ်အောက်ခြေ မြေကြီး — မပျော့အောင်၊ ရေမစိမ်အောင်
• တူးပြီးရင် ချက်ချင်း PC လောင်းရန် (မြေကြီး ပျော့မသွားအောင်)`
},

{
  id: "foundation-footing",
  title: "အုတ်မြစ် (Foundation / Footing)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 9,
  tags: ["foundation", "footing", "အုတ်မြစ်", "PC", "lean concrete"],
  summary: "အဆောက်အဦရဲ့ အလေးကို မြေကြီးဆီ ဖြန့်ဝေပေးတဲ့ အခြေခံ။",
  detail: `• Shallow foundation — isolated footing, strip footing, raft
• Deep foundation — pile (သီးခြားမှတ်စု)
• အဆင့်လိုက်လုပ်ရမှာ — excavation → lean concrete (PC) → rebar → formwork → concrete → curing
• Lean concrete (PC) — 50–100 mm၊ 1:4:8 / 1:3:6၊ footing အောက်ခြေ ညှိရန်
• Footing rebar — bottom mesh (main + distribution)
• Concrete grade — M20 (1:1.5:3) သာမန်၊ M25 အကြီးစား
• Cover — footing အောက်မှာ 50–75 mm
• Curing — 7 ရက် (အနည်းဆုံး)
• Bearing capacity နဲ့ footing size ဆက်စပ်
• Formwork ဖြုတ်ရန် — 24–48 နာရီကြာမှ (side form)`,
  svg: `<svg viewBox="0 0 460 360" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;background:#f9fbfd;border-radius:8px;padding:10px;display:block">
<rect x="20" y="90" width="420" height="250" fill="#e9dfd0"/>
<line x1="20" y1="90" x2="440" y2="90" stroke="#8a6d3b" stroke-width="2" stroke-dasharray="6,4"/>
<text x="325" y="82" font-family="Pyidaungsu,sans-serif" font-size="12" fill="#8a6d3b">GL (မြေမျက်နှာပြင်)</text>
<rect x="140" y="220" width="180" height="20" fill="#b8c4ce" stroke="#0f3d5c" stroke-width="1"/>
<text x="230" y="234" text-anchor="middle" font-family="Pyidaungsu,sans-serif" font-size="10" fill="#0f3d5c">Lean Concrete (PC) 50–100 mm</text>
<rect x="150" y="150" width="160" height="70" fill="#cfe0ee" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="230" y="190" text-anchor="middle" font-family="Pyidaungsu,sans-serif" font-size="12" fill="#0f3d5c">Footing</text>
<rect x="205" y="20" width="50" height="130" fill="#d9e2ec" stroke="#0f3d5c" stroke-width="1.5"/>
<text x="230" y="45" text-anchor="middle" font-family="Pyidaungsu,sans-serif" font-size="11" fill="#0f3d5c">Column</text>
<line x1="160" y1="205" x2="300" y2="205" stroke="#c0392b" stroke-width="2"/>
<line x1="160" y1="212" x2="300" y2="212" stroke="#c0392b" stroke-width="2"/>
<line x1="218" y1="25" x2="218" y2="210" stroke="#c0392b" stroke-width="3"/>
<line x1="242" y1="25" x2="242" y2="210" stroke="#c0392b" stroke-width="3"/>
<text x="315" y="200" font-family="Pyidaungsu,sans-serif" font-size="11" fill="#c0392b">Rebar</text>
<text x="30" y="330" font-family="Pyidaungsu,sans-serif" font-size="12" fill="#8a6d3b">မြေကြီး (Soil)</text>
</svg>`
},

{
  id: "piling",
  title: "ပနှက်ရိုက်ခြင်း (Piling)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 10,
  tags: ["pile", "piling", "ပနှက်", "deep foundation"],
  summary: "မြေကြီးခံနိုင်ရည်နည်းတဲ့နေရာမှာ အလေးကို နက်ရှိုင်းတဲ့အထိ သယ်ဆောင်တဲ့ အခြေခံ။",
  detail: `• Bored pile — တွင်းတူး၊ rebar cage ထည့်၊ ကွန်ကရစ်လောင်း
• Driven pile — ရိုက်သွင်းတဲ့ (PC pile / timber pile)
• Pile cap — pile များကို ပေါင်းစည်းတဲ့ ကွန်ကရစ်ထုပ်
• ဘယ်အခါသုံးလဲ — bearing capacity နည်း၊ အဆောက်အဦလေး၊ မြေပျော့ထူ
• Pile စမ်းသပ်ခြင်း — PDA test, static load test
• Pile spacing — 2.5D–3D
• အရည်အသွေး — concrete slump, rebar cage, borehole စစ်
• Myanmar မှာ high-rise အတွက် bored pile များတယ်
• Pile cap မှာ column starter bar ထုတ်ထားရမည်`
},

{
  id: "ground-beam",
  title: "မြေခံထုတ် / Plinth Beam",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 11,
  tags: ["ground beam", "plinth beam", "column starter", "မြေခံထုတ်"],
  summary: "Footing နဲ့ column ကို ချိတ်ဆက်ပြီး မြေမျက်နှာပြင်နားမှာ ခံထားတဲ့ beam။",
  detail: `• Plinth beam — footing ထိပ်မှာ (သို့) မြေမျက်နှာပြင်နားမှာ
• Column starter bar — column သံချောင်းကို beam ထဲကနေ ထုတ်ထား
• Backfilling — အုတ်မြစ်ပြီးရင် မြေပြန်ဖို့ (layer by layer, compact)
• Plinth height — မြေကြီးထက် 300–450 mm (ရေမဝင်အောင်)
• DPC (Damp Proof Course) — အစိုဓာတ်တက်မလာအောင်
• Beam size — 9"×12" / 9"×9" (ပုံစံအတိုင်း)
• Curing မမေ့ပါနဲ့
• Backfill မြေကို ကောင်းကောင်း compact လုပ်ပါ (နောက်မှ ကြမ်းခင်းမတက်အောင်)`
},

{
  id: "column",
  title: "တိုင် (Column)",
  category: "ဖွဲ့စည်းပုံ",
  date: "2026-12-19",
  order: 12,
  tags: ["column", "တိုင်", "rebar", "structure"],
  summary: "အပေါ်ကနေ အောက်ကို load သယ်ဆောင်တဲ့ အဓိကဖွဲ့စည်းပုံ။",
  detail: `• Axial load + bending moment ခံ
• Size — 9"×9", 9"×12", 12"×12", 12"×18" (ပုံစံအတိုင်း)
• Rebar — main bar (longitudinal) + tie / stirrup (ချိတ်)
• Tie spacing — အပေါ်အောက် ပိုးပို (100–150 mm)，အလယ် (200–300 mm)
• Concrete cover — 40 mm (column)
• Formwork — သစ်သား / သံ formwork，clamp နဲ့ တင်း
• Curing — 7 ရက်
• Lap length — rebar ဆက်ရာမှာ 40–50 d
• Column တစ်ခုနဲ့တစ်ခု center line ကိုက်ရမည်
• ကွန်ကရစ်လောင်းရာမှာ honeycomb မဖြစ်အောင် vibrate`
},

{
  id: "beam-slab",
  title: "ထုပ်တန် / ကြမ်းခင်း (Beam & Slab)",
  category: "ဖွဲ့စည်းပုံ",
  date: "2026-12-19",
  order: 13,
  tags: ["beam", "slab", "ထုပ်တန်", "ကြမ်းခင်း", "structure"],
  summary: "အပေါ်ထပ် / အမိုးကို ထောက်ထားတဲ့ beam နဲ့ slab။",
  detail: `• Beam — bending + shear ခံ，main bar (အောက်) + top bar (အပေါ်)
• Stirrup — shear အတွက်，spacing ပုံစံအတိုင်း
• Slab — one-way (အချိုး > 2) / two-way (အချိုး ≤ 2)
• Slab thickness — 100–150 mm (ပုံစံအတိုင်း)
• Slab rebar — main + distribution，top (support) + bottom (mid-span)
• Formwork — plywood + steel prop + joist
• Shoring ကို concrete 28-day မပြည့်မချင်း မဖျက်ရ
• Curing — slab မှာ 7–14 ရက်
• Concrete pump / bucket နဲ့ လောင်း`
},

{
  id: "brickwork",
  title: "အုတ်စီခြင်း (Brickwork)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 14,
  tags: ["brick", "wall", "အုတ်", "masonry"],
  summary: "နံရံအတွက် အုတ်စီခြင်း — အထူ 4.5\" / 9\"။",
  detail: `• 4.5" (half brick) — partition / interior wall
• 9" (full brick) — external / load-bearing wall
• Brick size — 9"×4.5"×3" (Myanmar standard)
• Mortar — 1:4 / 1:5 (cement:sand)
• Bond — stretcher, header, English, Flemish
• Lintel — တံခါး / ပြတင်းပေါက်အပေါ် beam
• Opening — အုတ်စီရာမှာ နေရာချန်
• Plumb & level — ဒေါင်လိုက်နဲ့ အလျားလိုက် စစ်
• Curing — အုတ်စီပြီး 3–7 ရက် ရေဖျန်း`
},

{
  id: "roof",
  title: "အမိုးလုပ်ခြင်း (Roof)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 15,
  tags: ["roof", "truss", "အမိုး", "roofing"],
  summary: "အမိုးဖွဲ့စည်းပုံနဲ့ အမိုးအကာ။",
  detail: `• Roof truss — timber / steel
• Roofing — zinc sheet, colour sheet, tile
• Slope — 15°–30° (sheet)，30°–45° (tile)
• Purlin — truss နဲ့ roofing ကြား အလျားလိုက်
• Waterproofing — အမိုးအောက် / အပေါ်
• Gutter & downpipe — ရေစီးရေလာ
• Ceiling — gypsum / plywood / PVC
• လေဝင်လေထွက် — ventilation
• Truss ကို anchor bolt နဲ့ column မှာ တွဲရမည်`
},

{
  id: "plastering-finishing",
  title: "အင်္ဂတေနှင့် အချောကိုင်ခြင်း (Plastering & Finishing)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 16,
  tags: ["plaster", "finishing", "paint", "tile", "အင်္ဂတေ"],
  summary: "နံရံ / ကြမ်းခင်း အချောကိုင်ခြင်း။",
  detail: `• Plaster — internal 12 mm，external 20 mm
• Mortar — 1:4 / 1:5
• Rendering — အပြင် (weather resistance)
• Skim coat — ချောအောင်
• Flooring — cement screed, tile, granite
• Tile — floor, wall；adhesive vs cement mortar
• Painting — primer + putty + 2 coats
• Damp proofing — နံရံအောက်ခြေ
• Curing — plaster ပြီးရင် 7 ရက် ရေဖျန်း`
}

];
