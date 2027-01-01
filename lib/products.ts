/**
 * Product data for spcvolt.com, taken from the SPC Earthing and SPC Wire &
 * Cable catalogues. Fields left undefined show as "to be added" on the page.
 *
 * priceFrom: PLACEHOLDER. Add a "price from" band in rupees (e.g. "₹1,850")
 * once SPC confirms it. Until then the page shows "Price on request".
 * standard: PLACEHOLDER for earthing and LPS products. The earthing catalogue
 * does not name the standards each product meets, so none are claimed yet.
 * datasheet: PLACEHOLDER. Path to a PDF under /public/downloads.
 */
export type Vertical = "earthing-lps" | "cables";

export type Product = {
  slug: string;
  name: string;
  vertical: Vertical;
  group: string;
  image: string;
  summary: string;
  details?: string[];
  specs?: { label: string; value: string }[];
  standard?: string;
  priceFrom?: string;
  datasheet?: string;
};

export const verticals = {
  "earthing-lps": {
    name: "Earthing & Lightning Protection",
    short: "Earthing & LPS",
    href: "/earthing-lps",
    intro:
      "A complete range for safe and effective grounding: earthing electrodes and rods, conductors and strips, chemical earthing compound, lightning arresters, surge protection and the accessories that hold a system together.",
  },
  cables: {
    name: "Wires & Cables",
    short: "Wires & Cables",
    href: "/cables",
    intro:
      "Overhead conductors, building wires, power, control, instrumentation and solar cables from SPC's plant at Bhiwadi, Rajasthan, for utilities, industry, infrastructure and renewable energy.",
  },
} as const;

export const products: Product[] = [
  // ---------- Earthing ----------
  {
    slug: "earthing-electrode",
    name: "Earthing Electrode",
    vertical: "earthing-lps",
    group: "Earthing electrodes & rods",
    image: "/images/products/electrode.webp",
    summary: "Grounding electrode used to establish a low-resistance electrical connection with the earth.",
    specs: [
      { label: "Grade", value: "Copper bonded, GI" },
      { label: "Sizes", value: "48 mm × 1 m, 48 mm × 2 m, 48 mm × 3 m, 58 mm × 1 m, 58 mm × 2 m, 58 mm × 3 m" },
    ],
  },
  {
    slug: "earthing-rod",
    name: "Earthing Rod",
    vertical: "earthing-lps",
    group: "Earthing electrodes & rods",
    image: "/images/products/earthing-rod.webp",
    summary: "Conductive rod driven into the ground to safely dissipate fault currents and lightning energy.",
    specs: [
      { label: "Grade", value: "Copper, copper bonded" },
      { label: "Type", value: "Palm welded, pencil type" },
      { label: "Sizes", value: "14 mm × 1 m, 14 mm × 2 m, 14 mm × 3 m, 17 mm × 1 m, 17 mm × 2 m, 17 mm × 3 m" },
    ],
  },
  {
    slug: "earthing-kit",
    name: "Earthing Kit",
    vertical: "earthing-lps",
    group: "Earthing electrodes & rods",
    image: "/images/products/earthing-kit.webp",
    summary: "One kit for a complete earthing and lightning protection point, ready for site.",
    details: [
      "High-efficiency lightning arrester",
      "3 earthing rods with pit covers",
      "Premium chemical compound",
      "Pre-configured ACDB/DCDB set",
    ],
  },
  {
    slug: "chemical-earthing-compound",
    name: "Chemical Earthing Compound",
    vertical: "earthing-lps",
    group: "Earthing compound & pits",
    image: "/images/products/earthing-compound.webp",
    summary: "Special conductive compound used to reduce soil resistivity and improve earthing system performance.",
    specs: [{ label: "Pack sizes", value: "10 kg, 15 kg and 25 kg" }],
  },
  {
    slug: "pit-cover",
    name: "Earth Pit Cover",
    vertical: "earthing-lps",
    group: "Earthing compound & pits",
    image: "/images/products/pit-cover.webp",
    summary: "Protective cover placed over earthing pits for safety, durability and easy maintenance access.",
    specs: [
      { label: "Material", value: "PVC, FRP, CI" },
      { label: "Sizes", value: '6×6, 6×8, 6×9 and 12×12 inches, different types' },
    ],
  },
  {
    slug: "aluminium-round-conductor",
    name: "Aluminium Round Conductor",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/aluminium-round-conductor.webp",
    summary: "Lightweight aluminium conductor for electrical grounding, bonding and power distribution.",
    specs: [{ label: "Sizes", value: "8 mm, 10 mm" }],
  },
  {
    slug: "copper-round-conductor",
    name: "Copper Round Conductor",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/copper-round-conductor.webp",
    summary: "High-conductivity copper conductor for efficient earthing, grounding and electrical safety systems.",
    specs: [{ label: "Sizes", value: "8 mm, 10 mm" }],
  },
  {
    slug: "aluminium-strip",
    name: "Aluminium Strip",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/aluminium-strip.webp",
    summary: "Corrosion-resistant aluminium strip for grounding, bonding and electrical connectivity.",
    specs: [
      { label: "Length", value: "3 m, 5–6 m" },
      { label: "Thickness", value: "2.5 mm, 3–25 mm, 3 mm" },
      { label: "Width", value: "20–300 mm, 30 mm, 40 mm" },
      { label: "Material", value: "Aluminium" },
    ],
  },
  {
    slug: "gi-strip",
    name: "GI Strip",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/gi-strip.webp",
    summary: "Galvanized iron strip for economical earthing, with durability and corrosion resistance.",
    specs: [
      { label: "Base material", value: "Mild steel" },
      { label: "Coating", value: "Zinc, 70–80 micron (average)" },
      { label: "Sizes", value: "25×3, 25×6, 32×6, 50×6" },
      { label: "Length", value: "5.5 m, 10 m" },
    ],
  },
  {
    slug: "copper-strip",
    name: "Copper Strip",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/copper-strip.webp",
    summary: "High-purity copper strip with excellent conductivity for earthing and electrical bonding systems.",
  },
  {
    slug: "gi-plate",
    name: "GI Earthing Plate",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/gi-plate.webp",
    summary: "Galvanized iron earthing plate for effective grounding in electrical installations.",
  },
  {
    slug: "busbar",
    name: "Busbar",
    vertical: "earthing-lps",
    group: "Conductors, strips & plates",
    image: "/images/products/busbar.webp",
    summary: "Sturdy metal bar for secure mounting, alignment and support of earthing and lightning protection components.",
  },
  {
    slug: "clamps",
    name: "Earthing Clamps",
    vertical: "earthing-lps",
    group: "Accessories",
    image: "/images/products/clamps.webp",
    summary: "Metal clamps that securely connect conductors, rods and strips in earthing systems.",
  },
  // ---------- Lightning protection ----------
  {
    slug: "ese-lightning-arrester",
    name: "ESE Lightning Arrester",
    vertical: "earthing-lps",
    group: "Lightning protection",
    image: "/images/products/ese-lightning-arrester.webp",
    summary: "Early Streamer Emission lightning arrester with a wider lightning capture radius.",
    details: [
      "Advanced protection: uses Early Streamer Emission technology to respond early to approaching lightning and protect the structure from direct strikes.",
      "Wider coverage: designed to cover a wider protection area when installed at an appropriate height, reducing the need for multiple air terminals in suitable applications.",
      "Robust build: made with corrosion-resistant materials for outdoor conditions and long-term performance.",
      "Easy integration: installed at an elevated location and connected to down-conductors and an earthing system to carry lightning current safely into the ground.",
    ],
  },
  {
    slug: "lightning-arrester",
    name: "Lightning Arrester",
    vertical: "earthing-lps",
    group: "Lightning protection",
    image: "/images/products/lightning-arrester.webp",
    summary: "Protective device that safeguards electrical systems from lightning surges and transient overvoltages.",
    specs: [
      { label: "Grade", value: "Copper, copper bonded" },
      { label: "Base", value: "Metal base, PVC base" },
      { label: "Sizes", value: "14 mm × 1 m, 14 mm × 2 m, 14 mm × 3 m, 17 mm × 1 m, 17 mm × 2 m, 17 mm × 3 m" },
    ],
  },
  {
    slug: "aluminium-air-terminal",
    name: "Aluminium Air Terminal",
    vertical: "earthing-lps",
    group: "Lightning protection",
    image: "/images/products/air-terminal.webp",
    summary: "Aluminium lightning air terminal that intercepts lightning strikes and safely diverts current to ground.",
  },
  {
    slug: "surge-protection-device",
    name: "Surge Protection Device (SPD)",
    vertical: "earthing-lps",
    group: "Lightning protection",
    image: "/images/products/spd.webp",
    summary: "Protects electrical and electronic equipment from voltage spikes and surges.",
    details: ["Fast response", "High surge capacity", "Durable and reliable design", "Easy installation"],
  },
  // ---------- Solar BOS and electrical (in the earthing catalogue) ----------
  {
    slug: "acdb-dcdb",
    name: "ACDB & DCDB Boxes",
    vertical: "earthing-lps",
    group: "Solar & electrical protection",
    image: "/images/products/acdb-dcdb.webp",
    summary: "IP67-rated AC and DC distribution boxes for industrial solar installations and projects.",
    details: [
      "Protection rating: IP67, for high-level protection against dust and water.",
      "Durability: heavy-duty enclosures built for harsh environments.",
      "Grid compatibility: engineered for the fluctuating conditions of the Indian power grid.",
      "The DCDB sits between the panels and the inverter, with DC-specific protection against high-voltage faults.",
    ],
  },
  {
    slug: "dc-mcb",
    name: "DC MCB",
    vertical: "earthing-lps",
    group: "Solar & electrical protection",
    image: "/images/products/mcb.webp",
    summary: "Reliable protection for solar DC circuits, for safe, efficient and uninterrupted system performance.",
    details: [
      "Overload and short-circuit protection",
      "Fast tripping and high breaking capacity",
      "Suited to solar PV, DCDB and battery systems",
    ],
  },
  {
    slug: "cable-tray",
    name: "Cable Trays",
    vertical: "earthing-lps",
    group: "Solar & electrical protection",
    image: "/images/products/cable-tray.webp",
    summary: "Support systems to organize, protect and route electrical and control cables safely.",
    details: [
      "Pre-galvanized cable tray",
      "Hot dip cable tray",
      "SS cable tray and SS mesh cable tray",
      "Aluminium cable tray",
      "Cable ladder",
      "Cable tray cover and GI coupler plate",
      "Multiple sizes available",
    ],
  },
  // ---------- Wires & cables ----------
  {
    slug: "acsr-conductor",
    name: "ACSR Conductors",
    vertical: "cables",
    group: "Overhead conductors",
    image: "/images/products/acsr-conductor.webp",
    summary: "Aluminium Conductor Steel Reinforced, up to 61 strands and 560 sq. mm.",
    specs: [
      { label: "Range", value: "61 strands, up to 560 sq. mm" },
      { label: "Specification", value: "IS:398-II, BS:215, ASTM:B232, DIN:48204, NFC:34120" },
    ],
    details: [
      "A stranded or solid steel core enclosed by strands of aluminium.",
      "Available with steel content from as low as 6% to as high as 40%.",
      "High tensile strength, suited to overhead ground wire, river crossings, extra-long spans and many other applications.",
    ],
  },
  {
    slug: "aaac-conductor",
    name: "AAAC Conductors",
    vertical: "cables",
    group: "Overhead conductors",
    image: "/images/products/aaac-conductor.webp",
    summary: "All Aluminium Alloy Conductor in high-strength aluminium-magnesium-silicon alloy, up to 61 strands and 560 sq. mm.",
    specs: [
      { label: "Range", value: "61 strands, up to 560 sq. mm" },
      { label: "Specification", value: "IS:398-IV, BS:3242, ASTM:B399, CSA:C49, DIN:48201, NFC:34125" },
    ],
    details: [
      "Bare overhead conductor for transmission and distribution lines that need more mechanical strength than AAC.",
      "Compared with ACSR of the same size: lighter, comparable strength, lower electrical losses and superior corrosion resistance.",
      "Carries at least 15–20% more current than ACSR of the same size.",
      "Stable up to 90 °C, against 75 °C for ACSR.",
      "Higher strength-to-weight ratio allows spans 2–15% longer, reducing tower and support costs.",
      "Ideal for coastal regions because of its corrosion resistance.",
    ],
  },
  {
    slug: "al59-conductor",
    name: "AL-59 Alloy Conductors",
    vertical: "cables",
    group: "Overhead conductors",
    image: "/images/products/al59-conductor.webp",
    summary: "AL-59 alloy conductors from 31 sq. mm (7/2.38 mm) to 910 sq. mm (61/4.36 mm).",
    specs: [
      { label: "Range", value: "31 sq. mm (7/2.38 mm) to 910 sq. mm (61/4.36 mm)" },
      { label: "Conductor standard", value: "SS4240814 / IS:398-Part-6:2021" },
      { label: "Alloy wire standard", value: "SS4240813" },
    ],
    details: [
      "For transmission and distribution lines from low voltage to ultra high voltage.",
      "Higher current capacity with a lower cross-section, for better power evacuation at lower grid cost.",
    ],
  },
  {
    slug: "lt-aerial-bunched-cable",
    name: "LT Aerial Bunched Cables",
    vertical: "cables",
    group: "Power cables",
    image: "/images/products/lt-ab-cable.webp",
    summary: "Insulated overhead distribution cables for safe, reliable low-tension networks.",
    details: [
      "Several insulated aluminium conductors bundled around a messenger wire.",
      "Lower power losses than bare conductors.",
      "Reduce the risk of theft and unauthorized connections, and improve safety.",
    ],
  },
  {
    slug: "lt-power-cable",
    name: "LT Power Cable",
    vertical: "cables",
    group: "Power cables",
    image: "/images/products/lt-power-cable.webp",
    summary: "Aluminium or copper conductor, PVC/XLPE insulated, laid up, inner sheathed, unarmoured or armoured, PVC sheathed.",
  },
  {
    slug: "lt-control-cable",
    name: "LT Control Cable",
    vertical: "cables",
    group: "Control & instrumentation",
    image: "/images/products/lt-control-cable.webp",
    summary: "Copper conductors, PVC/XLPE insulated, laid up, inner sheathed, unarmoured or armoured, PVC sheathed.",
  },
  {
    slug: "control-cable",
    name: "Control Cables (up to 61 cores)",
    vertical: "cables",
    group: "Control & instrumentation",
    image: "/images/products/control-cable.webp",
    summary: "Solid or stranded annealed copper conductor cables with colour-coded cores, up to 61 cores, 650/1100 V grade, ISI marked.",
    specs: [
      { label: "Grade", value: "650/1100 V" },
      { label: "Cores", value: "Up to 61" },
      { label: "Standards", value: "IS 1554 (Pt-1), BS 5467, BS 6346, BS 6724, BSEN 50288-7, IEC 60227-1, IEC 60227-2, IEC 60227-3, IEC 60502-1" },
      { label: "Applications", value: "Control circuits in power plants and industrial installations; railway signalling networks" },
    ],
  },
  {
    slug: "instrumentation-cable",
    name: "Instrumentation Cables",
    vertical: "cables",
    group: "Control & instrumentation",
    image: "/images/products/instrumentation-cable.webp",
    summary: "Multi-core, multi-pair and multi-quad cables with resistance to noise and induction, 650/1100 V grade, 0.5 to 2.5 sq. mm.",
    specs: [
      { label: "Grade", value: "650/1100 V" },
      { label: "Size", value: "0.5 to 2.5 sq. mm" },
      { label: "Standards", value: "IS 5608 (Parts I, II, III), BS 5308 (Part I), BS 1584 (Parts I, II, III), IEC 189-5 (Part III), BS 6360, BS 5099 (Part II)" },
      { label: "Applications", value: "Process control, A/D converters, building management systems, aerospace and defence, power plants, chemical and petrochemical industries, microprocessor-based instrumentation" },
    ],
  },
  {
    slug: "flexible-wires",
    name: "Flexible Wires (FR, FRLS, ZHLS)",
    vertical: "cables",
    group: "Building wires",
    image: "/images/products/flexible-wires.webp",
    summary: "Premium PVC insulated copper house wire for residential, commercial and industrial installations.",
    details: [
      "Fire-safe wires with flame retardancy, heat resistance, low smoke and zero-halogen options.",
    ],
    specs: [
      { label: "Types", value: "FR, FRLS, ZHLS" },
      { label: "Standards", value: "IS 694, BS 6231:2006, BSEN 50525-2-31, BSEN 50525-2-11, BS 6004:2012 + A1, BS 7211:2012 + A1, IEC 60227-3, UL 44, UL 66, AS/NZS 5000.1, AS/NZS 5000.2" },
      { label: "Applications", value: "Residential and commercial buildings, conduit, duct or tray installation, industrial and utility facilities, switchboard and equipment wiring" },
    ],
  },
  {
    slug: "solar-cable",
    name: "Solar Cables",
    vertical: "cables",
    group: "Solar cables",
    image: "/images/products/solar-cable.webp",
    summary: "DC cables for photovoltaic systems, between modules, combiner boxes and inverters. UV, weather and ozone resistant for outdoor use.",
  },
];

export function productsFor(v: Vertical) {
  return products.filter((p) => p.vertical === v);
}

export function groupsFor(v: Vertical) {
  const list = productsFor(v);
  const groups: { name: string; items: Product[] }[] = [];
  for (const p of list) {
    let g = groups.find((x) => x.name === p.group);
    if (!g) {
      g = { name: p.group, items: [] };
      groups.push(g);
    }
    g.items.push(p);
  }
  return groups;
}

export function getProduct(v: Vertical, slug: string) {
  return products.find((p) => p.vertical === v && p.slug === slug);
}
