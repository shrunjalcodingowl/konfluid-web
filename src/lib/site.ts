export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Solutions", href: "/#solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Partners", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const SOLUTION_LINKS = [
  { label: "Flow Measurement", href: "/flow-measurement" },
  { label: "Pressure - Level Measurement", href: "/pressure-level" },
  { label: "Lubrication", href: "/lubrication" },
  { label: "Filtration", href: "/filtration" },
  { label: "Pneumatics", href: "/pneumatic-components" },
] as const;

export const PARTNERS = [
  "Kayflow Instruments",
  "Satron Instruments",
  "MEPB Industries",
  "Flow-Mon",
  "CKD",
  "Contec",
  "Jouka",
  "RFT Riko",
  "Gruetzner",
  "Assalub",
] as const;

export const COMPANY = {
  name: "KonFluid Engineers",
  since: 2015,
  addressLines: [
    "FF 22, Amrapali Axiom,",
    "Near Ambli Bopal Junction,",
    "Ahmedabad, 380058,",
    "Gujarat, India",
  ],
  email: "sales@konfluid.in",
  phone: "+91 9824006300",
  phoneHref: "+919824006300",
  website: "konfluid.in",
} as const;

export const WHATSAPP_URL = "https://wa.me/919824006300";

const MAP_QUERY = encodeURIComponent(
  "Amrapali Axiom, Near Ambli Bopal Junction, Ahmedabad 380058, Gujarat, India",
);

export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&output=embed`;

export const ENQUIRY_AREAS = [
  "Flow",
  "Pressure",
  "Level",
  "Lubrication",
  "Filtration",
  "Pneumatics",
  "Other",
] as const;
