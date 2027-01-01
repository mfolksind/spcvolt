/** Segment (solution) pages. Product lists link into the catalogue. */
export type Segment = {
  slug: string;
  name: string;
  summary: string;
  needs: string[];
  products: string[]; // product slugs
};

export const segments: Segment[] = [
  {
    slug: "utility-solar",
    name: "Utility-scale solar",
    summary: "Earthing, lightning protection and DC protection for large ground-mounted solar plants.",
    needs: [
      "Earthing for module structures, inverters and transformers across a large site",
      "Lightning protection for open arrays and control rooms",
      "Surge and DC protection between strings, combiner boxes and inverters",
      "Bulk supply against project schedules, with documents for EPC approval",
    ],
    products: ["earthing-electrode", "chemical-earthing-compound", "gi-strip", "aluminium-strip", "ese-lightning-arrester", "surge-protection-device", "acdb-dcdb", "solar-cable"],
  },
  {
    slug: "ci-solar",
    name: "C&I and rooftop solar",
    summary: "Complete earthing and protection kits for factory, warehouse and commercial rooftop solar.",
    needs: [
      "Separate earthing for DC side, AC side and lightning protection",
      "Lightning arresters sized to roof area and height",
      "IP-rated ACDB and DCDB boxes and DC MCBs",
      "Kits that a contractor can install in a day",
    ],
    products: ["earthing-kit", "earthing-rod", "chemical-earthing-compound", "pit-cover", "lightning-arrester", "acdb-dcdb", "dc-mcb", "solar-cable"],
  },
  {
    slug: "buildings",
    name: "Buildings and housing",
    summary: "Earthing and lightning protection for residential towers, offices, hospitals and public buildings.",
    needs: [
      "External lightning protection: air terminals, down conductors and earth termination",
      "Safety earthing for electrical installations",
      "Surge protection for lifts, pumps and building electronics",
      "Fire-safe building wires",
    ],
    products: ["ese-lightning-arrester", "aluminium-air-terminal", "copper-round-conductor", "earthing-electrode", "clamps", "surge-protection-device", "flexible-wires"],
  },
  {
    slug: "factories",
    name: "Factories and industry",
    summary: "Plant earthing, lightning protection and cabling for industrial sites.",
    needs: [
      "Equipment and system earthing across the plant",
      "Lightning protection for tall structures, tanks and sheds",
      "Earthing conductors, strips and busbars",
      "Power, control and instrumentation cables and cable trays",
    ],
    products: ["earthing-electrode", "gi-strip", "copper-strip", "busbar", "lightning-arrester", "lt-power-cable", "control-cable", "cable-tray"],
  },
  {
    slug: "data-centres",
    name: "Data centres",
    summary: "Low-resistance earthing and surge protection for sensitive, always-on equipment.",
    needs: [
      "Low earth resistance for equipment and clean earth",
      "Surge protection at incoming supply and distribution boards",
      "Lightning protection for the building",
      "Instrumentation and control cabling",
    ],
    products: ["earthing-electrode", "chemical-earthing-compound", "copper-strip", "surge-protection-device", "ese-lightning-arrester", "instrumentation-cable", "cable-tray"],
  },
  {
    slug: "ev-charging",
    name: "EV charging",
    summary: "Earthing and surge protection for charging stations and depots.",
    needs: [
      "Earthing for each charger and the supply point",
      "Surge protection for charger electronics",
      "Power cables and cable management",
    ],
    products: ["earthing-rod", "chemical-earthing-compound", "pit-cover", "surge-protection-device", "lt-power-cable", "cable-tray"],
  },
];

export function getSegment(slug: string) {
  return segments.find((s) => s.slug === slug);
}
