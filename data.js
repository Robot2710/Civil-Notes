// ============================================================
// Civil Engineering Notes — Data File (Step + Diagram version)
// ------------------------------------------------------------
// steps: [ { text: "...", diagram: "key", image: "photo.jpg" } ]
// diagram key များ: planning, soil, design, estimate, permit,
// setting-out, excavation, foundation, pile, plinth, column,
// beam-slab, brickwork, roof, plaster, mep, handover, rebar,
// curing, concrete
// (ကိုယ်ပိုင်ပုံထည့်ချင်ရင် အဲ့ step ထဲမှာ image:"myphoto.jpg" ထည့်ပါ)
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
  summary: "အိမ်တစ်လုံးဆောက်တဲ့အခါ စတင်ခြင်းကနေ လွှဲပြောင်းပေးအပ်ခြင်းအထိ အဓိကအဆင့် ၁၆ ဆင့်နှင့် တစ်ဆင့်ချင်းစီအတွက် ပုံများ။",
  steps: [
    { text: "၁။ စီမံကိန်းစတင်ခြင်း — site ရွေးချယ်ခြင်း၊ ဘတ်ဂျက်သတ်မှတ်ခြင်း၊ ပိုင်ဆိုင်မှုစာရွက်စစ်ဆေးခြင်း", diagram: "planning" },
    { text: "၂။ မြေကြီးစစ်ဆေးခြင်း (Soil Investigation) — bearing capacity နှင့် မြေအလွှာသိရန်", diagram: "soil" },
    { text: "၃။ ဒီဇိုင်းနှင့် ပုံစံ (Design & Drawings) — Architectural + Structural + MEP ပုံစံများ", diagram: "design" },
    { text: "၄။ ခန့်မှန်းခြေ (Estimation / BOQ) — ကုန်ကျစရိတ်နှင့် ပစ္စည်းပမာဏ တွက်ချက်ခြင်း", diagram: "estimate" },
    { text: "၅။ ဆောက်လုပ်ခွင့် (Building Permit) — စည်ပင်သာယာရုံးမှ ခွင့်ပြုချက်ရယူခြင်း", diagram: "permit" },
    { text: "၆။ မျဉ်းကြိုးချခြင်း (Setting Out) — grid line များကို မြေပေါ်တွင် တိကျစွာချမှတ်ခြင်း", diagram: "setting-out" },
    { text: "၇။ တူးခြင်း (Excavation) — footing pit / trench များ တူးခြင်း", diagram: "excavation" },
    { text: "၈။ အုတ်မြစ် (Foundation) — PC → Footing → Column starter (လိုအပ်လျှင် Pile)", diagram: "foundation" },
    { text: "၉။ မြေခံထုတ် (Plinth Beam) — footing နှင့် column ချိတ်ဆက်ပြီး မြေပြန်ဖို့ခြင်း", diagram: "plinth" },
    { text: "၁၀။ တိုင် (Column) — rebar၊ formwork၊ ကွန်ကရစ်လောင်းပြီး curing လုပ်ခြင်း", diagram: "column" },
    { text: "၁၁။ ထုပ်တန်/ကြမ်းခင်း (Beam & Slab) — formwork၊ rebar နှင့် ကွန်ကရစ်လောင်းခြင်း", diagram: "beam-slab" },
    { text: "၁၂။ နံရံ (Brickwork) — အုတ်စီခြင်း (4.5\" / 9\") နှင့် lintel", diagram: "brickwork" },
    { text: "၁၃။ အမိုး (Roof) — truss၊ purlin နှင့် အမိုးအကာ", diagram: "roof" },
    { text: "၁၄။ အင်္ဂတေ/အချောကိုင် (Plastering & Finishing) — plaster၊ tile၊ ဆေးသုတ်", diagram: "plaster" },
    { text: "၁၅။ MEP — လျှပ်စစ်၊ ရေပိုက်၊ သန့်စင်စနစ်များ", diagram: "mep" },
    { text: "၁၆။ လွှဲပြောင်းပေးအပ်ခြင်း (Handover) — စစ်ဆေးပြီး လွှဲပြောင်းပေးအပ်ခြင်း", diagram: "handover" }
  ]
},

{
  id: "site-selection",
  title: "မြေနေရာရွေးချယ်ခြင်း (Site Selection)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 2,
  tags: ["site", "land", "မြေနေရာ", "planning"],
  summary: "အိမ်ဆောက်ဖို့ မြေနေရာရွေးချယ်တဲ့အခါ စစ်ဆေးရမယ့် အချက်များ။",
  steps: [
    { text: "ပိုင်ဆိုင်မှုစာရွက်စာတမ်း — ဂရန် / ပိုင်ဆိုင်မှုအထောက်အထား စစ်ဆေးပါ", diagram: "permit" },
    { text: "မြေအမျိုးအစား — ရွှံ့၊ သဲ၊ ကျောက်စရစ် (soil type က foundation ဒီဇိုင်းကို ဆုံးဖြတ်တယ်)", diagram: "soil" },
    { text: "ရေမြုပ်နိုင်ခြေ — ရေကြီးရေလျှံ မြေနိမ့်ပိုင်းလား စစ်ဆေးပါ", diagram: "excavation" },
    { text: "လမ်း / ရေမြောင်း / မီးလိုင်း ရောက်ရှိမှုနှင့် ပတ်ဝန်းကျင် အခြေအနေ", diagram: "planning" },
    { text: "မြေမျက်နှာပြင် အမြင့်အနိမ့် (level) နှင့် မြေအောက်ရေမျက်နှာပြင် (water table)", diagram: "soil" },
    { text: "အနာဂတ် တိုးချဲ့နိုင်မှု (extension) အတွက် နေရာလွတ်ထားရှိမှု", diagram: "design" }
  ]
},

{
  id: "soil-investigation",
  title: "မြေကြီးစစ်ဆေးခြင်း (Soil Investigation)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 3,
  tags: ["soil", "SPT", "bearing capacity", "test pit"],
  summary: "အုတ်မြစ်ဒီဇိုင်းအတွက် မြေကြီးရဲ့ ခံနိုင်ရည်ကို သိရန် စစ်ဆေးခြင်း။",
  steps: [
    { text: "Test pit (တွင်းတူး) — ၁.၅–၃ m အနက်၊ မြေအလွှာကြည့်ခြင်း (သာမန်အိမ်အတွက် လုံလောက်)", diagram: "soil" },
    { text: "Borehole + SPT (Standard Penetration Test) — အကြီးစားအဆောက်အဦအတွက်", diagram: "pile" },
    { text: "Bearing capacity (q_all) — kN/m² သို့မဟုတ် ton/ft² သိရှိရန်", diagram: "foundation" },
    { text: "မြေအောက်ရေမျက်နှာပြင် (GWT) အမြင့်နှင့် Lab test (sieve, atterberg, compaction)", diagram: "soil" },
    { text: "ရလဒ်ကို foundation type (shallow vs pile) ရွေးချယ်ရာတွင် အသုံးပြုခြင်း", diagram: "pile" }
  ]
},

{
  id: "design-drawings",
  title: "ဒီဇိုင်းနှင့် ပုံစံများ (Design & Drawings)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 4,
  tags: ["design", "drawing", "plan", "structural", "architectural"],
  summary: "အိမ်မဆောက်ခင် လိုအပ်တဲ့ ပုံစံများ — Architectural, Structural, MEP။",
  steps: [
    { text: "Architectural — Plan (မြေပုံ), Elevation (မျက်နှာစာ), Section (ဖြတ်ပိုင်း)", diagram: "design" },
    { text: "Structural — Foundation plan, Column layout, Beam/Slab layout, Rebar detail", diagram: "foundation" },
    { text: "MEP — Electrical, Plumbing, Sanitary layout", diagram: "mep" },
    { text: "Scale, Grid line (A,B,C / 1,2,3) နှင့် Title block ပြည့်စုံရမည်", diagram: "setting-out" },
    { text: "ဒီဇိုင်းကို engineer / architect နဲ့ အတည်ပြုပြီး site မှာ အလွယ်ဖတ်နိုင်အောင် ရှင်းရှင်းလင်းလင်းရေးပါ", diagram: "permit" }
  ]
},

{
  id: "building-permit",
  title: "ဆောက်လုပ်ခွင့်ပြုချက် (Building Permit)",
  category: "စတင်ခြင်း",
  date: "2026-12-19",
  order: 6,
  tags: ["permit", "စည်ပင်", "legal", "ဆောက်လုပ်ခွင့်"],
  summary: "အိမ်မဆောက်ခင် စည်ပင်သာယာရုံးက ရယူရမယ့် ခွင့်ပြုချက်။",
  steps: [
    { text: "မြို့နယ်စည်ပင်သာယာရေးအဖွဲ့ (MCDC / YCDC) မှာ လျှောက်ထားရခြင်း", diagram: "permit" },
    { text: "လိုအပ်တဲ့စာရွက် — မြေပိုင်ဆိုင်မှုစာရွက်၊ ပုံစံ (plan, elevation, section)၊ owner ID", diagram: "design" },
    { text: "ကန့်သတ်ချက်များ — setback (မြေဝင်း)၊ FAR၊ အမြင့်၊ ခေါင်မိုး စသည့် စည်းကမ်းများလိုက်နာရမည်", diagram: "planning" },
    { text: "Permit ရမှ ဆောက်ရမည် — မရရင် ဒဏ်ငွေ / ဖြိုခွဲခံရနိုင်ပြီး ပြီးစီးလျှင် Completion certificate တင်ပြရမည်", diagram: "handover" }
  ]
},

{
  id: "estimation-basics",
  title: "ခန့်မှန်းခြေ အခြေခံ (Estimation / BOQ)",
  category: "ခန့်မှန်းခြေ",
  date: "2026-12-19",
  order: 5,
  tags: ["estimation", "BOQ", "quantity", "cost", "take-off"],
  summary: "ဆောက်လုပ်ရေးကုန်ကျစရိတ် ခန့်မှန်းတွက်ချက်နည်း အခြေခံ။",
  steps: [
    { text: "Quantity take-off — ပစ္စည်းပမာဏ တွက်ချက်ခြင်းနှင့် BOQ (item, unit, qty, rate, amount) ပြုလုပ်ခြင်း", diagram: "estimate" },
    { text: "Unit များ — m³ (ကွန်ကရစ်), m² (အင်္ဂတေ/ကြမ်းခင်း), kg (သံချောင်း), no. (အုတ်/တံခါး)", diagram: "brickwork" },
    { text: "Concrete ratio — 1:2:4 (M15/20), 1:1.5:3 (M20/25), 1:3:6 (mass) နှင့် Cement 1 bag = 50 kg ≈ 0.035 m³", diagram: "concrete" },
    { text: "သံချောင်း — D10 = 0.617 kg/m, D12 = 0.888, D16 = 1.579, D20 = 2.466", diagram: "rebar" },
    { text: "Labor & material rate (ဒေသိယဈေးနှုန်း) + Contingency 5–10% + Profit & overhead 10–15% ထည့်တွက်ရန်", diagram: "estimate" }
  ]
},

{
  id: "setting-out",
  title: "မျဉ်းကြိုးချခြင်း (Setting Out)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 7,
  tags: ["setting out", "layout", "grid", "မျဉ်းကြိုး"],
  summary: "ပုံစံထဲက grid line တွေကို မြေပေါ်မှာ တိကျစွာ ချမှတ်ခြင်း။",
  steps: [
    { text: "Benchmark (အမြင့်အနိမ့် ရည်ညွှန်းမှတ်) နှင့် Grid line (A,B,C / 1,2,3) များကို structural drawing အတိုင်းသတ်မှတ်ပါ", diagram: "setting-out" },
    { text: "Peg / stake ထူပြီး မျဉ်းကြိုးတင်းခြင်း၊ 3-4-5 method ဖြင့် အဂ္ဂလ (90°) စစ်ဆေးခြင်း", diagram: "design" },
    { text: "Offset line — အုတ်မြစ်တူးရာမှာ နံရံအထူ + working space ထည့်တွက်ထားရမည်", diagram: "excavation" },
    { text: "Column center line ကို မြေပေါ်တွင် မှတ်ထားပြီး မျဉ်းကြိုးမရွေ့အောင် ထိန်းသိမ်းခြင်း", diagram: "column" }
  ]
},

{
  id: "excavation",
  title: "တူးခြင်း (Excavation)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 8,
  tags: ["excavation", "တူး", "earthwork", "trench"],
  summary: "အုတ်မြစ်အတွက် မြေတူးခြင်း — footing trench / pit။",
  steps: [
    { text: "Footing pit — footing size + working space (ပတ်လည် 150–300 mm) ချန်၍ တူးခြင်း", diagram: "excavation" },
    { text: "အနက် — design အတိုင်း (GWT အောက်ဆိုရင် dewatering လိုအပ်ခြင်း)", diagram: "soil" },
    { text: "မြေပျော့ရင် slope ပေး (1:0.5 စသည်) / shoring ထောက်ခြင်းနှင့် ရေမဝင်အောင် channel လုပ်ခြင်း", diagram: "excavation" },
    { text: "မြေကြီးကို ပြန်ဖို့ (backfill) နဲ့ သယ်ထုတ်ရန် ခွဲခြားထားပြီး တူးပြီးရင် ချက်ချင်း PC လောင်းရန်", diagram: "foundation" }
  ]
},

{
  id: "foundation-footing",
  title: "အုတ်မြစ် (Foundation / Footing)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 9,
  tags: ["foundation", "footing", "အုတ်မြစ်", "PC", "lean concrete"],
  summary: "အဆောက်အဦရဲ့ အလေးကို မြေကြီးဆီ ဖြန့်ဝေပေးတဲ့ အခြေခံ။",
  steps: [
    { text: "အမျိုးအစားများ — Shallow foundation (isolated, strip, raft) နှင့် Deep foundation (pile)", diagram: "foundation" },
    { text: "Lean concrete (PC) — 50–100 mm၊ 1:4:8 / 1:3:6 ဖြင့် အောက်ခြေညှိခြင်း", diagram: "concrete" },
    { text: "Footing rebar — bottom mesh (main + distribution) ထည့်ပြီး cover 50–75 mm ထားရှိခြင်း", diagram: "rebar" },
    { text: "Formwork တပ်ပြီး M20 (1:1.5:3) / M25 ကွန်ကရစ်လောင်းခြင်း (side form 24–48 နာရီကြာမှ ဖြုတ်)", diagram: "foundation" },
    { text: "Curing — 7 ရက်အနည်းဆုံး ရေဖျန်းခြင်း", diagram: "curing" }
  ]
},

{
  id: "piling",
  title: "ပနှက်ရိုက်ခြင်း (Piling)",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 10,
  tags: ["pile", "piling", "ပနှက်", "deep foundation"],
  summary: "မြေကြီးခံနိုင်ရည်နည်းတဲ့နေရာမှာ အလေးကို နက်ရှိုင်းတဲ့အထိ သယ်ဆောင်တဲ့ အခြေခံ။",
  steps: [
    { text: "Bored pile (တွင်းတူး၊ rebar cage ထည့်၊ ကွန်ကရစ်လောင်း) နှင့် Driven pile (PC/timber pile ရိုက်သွင်း)", diagram: "pile" },
    { text: "ဘယ်အခါသုံးလဲ — bearing capacity နည်း၊ အဆောက်အဦလေး၊ မြေပျော့ထူသောနေရာ", diagram: "soil" },
    { text: "Pile cap — pile များကို ပေါင်းစည်းတဲ့ ကွန်ကရစ်ထုပ်နှင့် Pile spacing 2.5D–3D", diagram: "foundation" },
    { text: "စမ်းသပ်ခြင်း — PDA test, static load test နှင့် concrete slump / rebar cage စစ်ဆေးခြင်း", diagram: "estimate" }
  ]
},

{
  id: "ground-beam",
  title: "မြေခံထုတ် / Plinth Beam",
  category: "မြေကြီးနှင့် အုတ်မြစ်",
  date: "2026-12-19",
  order: 11,
  tags: ["ground beam", "plinth beam", "column starter", "မြေခံထုတ်"],
  summary: "Footing နဲ့ column ကို ချိတ်ဆက်ပြီး မြေမျက်နှာပြင်နားမှာ ခံထားတဲ့ beam။",
  steps: [
    { text: "Plinth beam — footing ထိပ်မှာ (သို့) မြေမျက်နှာပြင်နားမှာ လုပ်ခြင်း (9\"×12\" / 9\"×9\")", diagram: "plinth" },
    { text: "Column starter bar — column သံချောင်းကို beam ထဲကနေ ထုတ်ထားရမည်", diagram: "column" },
    { text: "Plinth height — မြေကြီးထက် 300–450 mm မြှင့်ပြီး DPC (Damp Proof Course) ထားရှိခြင်း", diagram: "brickwork" },
    { text: "Backfilling — မြေပြန်ဖို့ပြီး layer by layer ကောင်းကောင်း compact လုပ်ခြင်း", diagram: "excavation" }
  ]
},

{
  id: "column",
  title: "တိုင် (Column)",
  category: "ဖွဲ့စည်းပုံ",
  date: "2026-12-19",
  order: 12,
  tags: ["column", "တိုင်", "rebar", "structure"],
  summary: "အပေါ်ကနေ အောက်ကို load သယ်ဆောင်တဲ့ အဓိကဖွဲ့စည်းပုံ။",
  steps: [
    { text: "Axial load + bending moment ခံပြီး Size — 9\"×9\", 9\"×12\", 12\"×12\", 12\"×18\"", diagram: "column" },
    { text: "Rebar — main bar (longitudinal) + tie/stirrup (အပေါ်အောက် 100–150 mm၊ အလယ် 200–300 mm)", diagram: "rebar" },
    { text: "Concrete cover — 40 mm ထားပြီး Lap length 40–50 d", diagram: "foundation" },
    { text: "Formwork — သစ်သား/သံ formwork၊ clamp နဲ့တင်းပြီး vibrate ဖြင့် honeycomb မဖြစ်အောင်လောင်းခြင်း", diagram: "column" },
    { text: "Curing — 7 ရက်ရေဖျန်းခြင်းနှင့် Column center line ကိုက်ညီမှုစစ်ဆေးခြင်း", diagram: "curing" }
  ]
},

{
  id: "beam-slab",
  title: "ထုပ်တန် / ကြမ်းခင်း (Beam & Slab)",
  category: "ဖွဲ့စည်းပုံ",
  date: "2026-12-19",
  order: 13,
  tags: ["beam", "slab", "ထုပ်တန်", "ကြမ်းခင်း", "structure"],
  summary: "အပေါ်ထပ် / အမိုးကို ထောက်ထားတဲ့ beam နဲ့ slab။",
  steps: [
    { text: "Beam — main bar (အောက်) + top bar (အပေါ်) နှင့် Stirrup (shear အတွက်)", diagram: "rebar" },
    { text: "Slab — one-way (>2) / two-way (≤2) ခွဲပြီး အထူ 100–150 mm", diagram: "beam-slab" },
    { text: "Slab rebar — main + distribution၊ top (support) + bottom (mid-span)", diagram: "rebar" },
    { text: "Formwork — plywood + steel prop + joist ဖြင့် ထောက်ပြီး concrete 28-day မပြည့်မချင်း Shoring မဖျက်ရ", diagram: "beam-slab" },
    { text: "Curing — slab မှာ 7–14 ရက် ရေဖျန်းခြင်း", diagram: "curing" }
  ]
},

{
  id: "brickwork",
  title: "အုတ်စီခြင်း (Brickwork)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 14,
  tags: ["brick", "wall", "အုတ်", "masonry"],
  summary: "နံရံအတွက် အုတ်စီခြင်း — အထူ 4.5\" / 9\"။",
  steps: [
    { text: "4.5\" (half brick) — partition/interior နှင့် 9\" (full brick) — external/load-bearing wall", diagram: "brickwork" },
    { text: "Brick size 9\"×4.5\"×3\" နှင့် Mortar 1:4 / 1:5 (cement:sand)", diagram: "concrete" },
    { text: "Bond (stretcher, header, English, Flemish) နှင့် တံခါး/ပြတင်းပေါက်အပေါ် Lintel ထည့်ခြင်း", diagram: "beam-slab" },
    { text: "Plumb & level စစ်ဆေးပြီး အုတ်စီပြီး 3–7 ရက် ရေဖျန်းခြင်း", diagram: "curing" }
  ]
},

{
  id: "roof",
  title: "အမိုးလုပ်ခြင်း (Roof)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 15,
  tags: ["roof", "truss", "အမိုး", "roofing"],
  summary: "အမိုးဖွဲ့စည်းပုံနဲ့ အမိုးအကာ။",
  steps: [
    { text: "Roof truss — timber / steel နှင့် ကွန်ကရစ် column မှာ anchor bolt နဲ့တွဲခြင်း", diagram: "roof" },
    { text: "Roofing — zinc sheet, colour sheet, tile နှင့် Slope 15°–30° (sheet) / 30°–45° (tile)", diagram: "roof" },
    { text: "Purlin — truss နဲ့ roofing ကြား အလျားလိုက်နှင့် Gutter & downpipe ရေစီးရေလာ", diagram: "mep" },
    { text: "Waterproofing, Ceiling (gypsum/plywood/PVC) နှင့် ventilation စီစဉ်ခြင်း", diagram: "plaster" }
  ]
},

{
  id: "plastering-finishing",
  title: "အင်္ဂတေနှင့် အချောကိုင်ခြင်း (Plastering & Finishing)",
  category: "ဆောက်လုပ်ရေး",
  date: "2026-12-19",
  order: 16,
  tags: ["plaster", "finishing", "paint", "tile", "အင်္ဂတေ"],
  summary: "နံရံ / ကြမ်းခင်း အချောကိုင်ခြင်း။",
  steps: [
    { text: "Plaster — internal 12 mm, external 20 mm (Mortar 1:4 / 1:5) နှင့် Skim coat ချောအောင်လုပ်ခြင်း", diagram: "plaster" },
    { text: "Flooring — cement screed, tile, granite နှင့် Tile adhesive / cement mortar", diagram: "plaster" },
    { text: "Painting — primer + putty + 2 coats နှင့် Damp proofing", diagram: "plaster" },
    { text: "Curing — plaster ပြီးရင် 7 ရက် ရေဖျန်းခြင်း", diagram: "curing" }
  ]
}

];
