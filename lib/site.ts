/**
 * Company-wide settings for spcvolt.com.
 *
 * Anything marked PLACEHOLDER still needs a real value from SPC before the
 * site goes live. See PLACEHOLDERS.md for the full list.
 */
export const site = {
  name: "SPC",
  legalName: "Shivpriya Cables",
  url: "https://spcvolt.com",
  tagline: "Tested electrical safety, made in India",
  email: "info@spcvolt.com",
  // From the SPC catalogues (contact page).
  phoneDisplay: "+91-9711826427",
  phoneHref: "tel:+919711826427",
  // PLACEHOLDER: WhatsApp business number. Leave empty to hide the WhatsApp
  // buttons. Format: country code + number, digits only, e.g. "919xxxxxxxxx".
  whatsapp: "",
  // Delhi is SPC's base (head office). Address from the SPC Earthing catalogue.
  corporateOffice: [
    "801-802, 8th Floor, KLJ Tower",
    "Netaji Subhash Place, Pitampura",
    "Delhi, India - 110034",
  ],
  factories: "Bhiwadi & Chopanki, Rajasthan, India",
  depots: ["Delhi", "Gujarat", "Karnataka", "Chhattisgarh", "Rajasthan"],
} as const;

export type Office = {
  city: string;
  country: string;
  role: string;
  address?: readonly string[]; // PLACEHOLDER where undefined
  phone?: string; // PLACEHOLDER where undefined
  email?: string; // PLACEHOLDER where undefined
};

export const offices: Office[] = [
  {
    city: "Delhi",
    country: "India",
    role: "Head office",
    address: [
      "801-802, 8th Floor, KLJ Tower",
      "Netaji Subhash Place, Pitampura",
      "Delhi, India - 110034",
    ],
    phone: "+91-9711826427",
    email: "info@spcvolt.com",
  },
  // PLACEHOLDER: addresses, phones and emails for the international offices.
  { city: "Dubai", country: "United Arab Emirates", role: "International office" },
  { city: "Montreal", country: "Canada", role: "International office" },
  { city: "Hong Kong", country: "Hong Kong SAR", role: "International office" },
];

export function whatsappLink(text?: string) {
  if (!site.whatsapp) return null;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.whatsapp}${q}`;
}

/** Figures from the SPC catalogues. Capacity figures are approximate. */
export const highlights = [
  { value: "1958", label: "Legacy since", note: "Three generations in aluminium and copper wire" },
  { value: "16,000 m²", label: "Manufacturing area", note: "Bhiwadi & Chopanki, Rajasthan" },
  { value: "approx. 45,000 MT", label: "Aluminium products a year", note: "Various grades and sizes" },
  { value: "approx. 80,000 km", label: "Cable capacity a year", note: "LT power, control and instrumentation cables" },
] as const;

/**
 * Pages held off the live site until SPC supplies their content
 * (promoter names and bios, international office addresses). While a path is
 * listed here, the page returns 404 and every link to it is hidden.
 * Remove a path from this list once its placeholders are filled in.
 */
export const heldPages: readonly string[] = ["/promoters", "/contact"];

export function isLive(href: string) {
  return !heldPages.includes(href);
}

export const nav = [
  { href: "/earthing-lps", label: "Earthing & LPS" },
  { href: "/cables", label: "Wires & Cables" },
  { href: "/fmeg", label: "FMEG" },
  { href: "/solutions", label: "Solutions" },
  { href: "/certificates", label: "Certificates" },
  { href: "/tools", label: "Tools" },
  { href: "/dealers", label: "Dealers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
