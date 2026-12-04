/* ==========================================================================
   SOLAR VEEDU — MD PORTFOLIO · CENTRAL CONTENT FILE
   --------------------------------------------------------------------------
   Every piece of personal and business content on the site lives here.
   Edit this file only — components read from it and never hard-code facts.

   SOURCE
   - Content below is taken from the official website https://solarveedu.com/
     (Home, About Us and Our Projects pages, read on 3 December 2026).
     Update it here whenever the official site changes.

   PLACEHOLDER CONVENTION
   - Any text wrapped in square brackets, e.g. "[Your quote]", is a
     placeholder. Replace it with verified information.
   - Numbers are `null` until a verified figure is supplied, and `verified`
     must be set to `true` before a statistic is animated or shown as fact.
   - Empty strings ("") for contact details mean "not provided" — the site
     will not render a link for them.
   - `settings.hidePlaceholders = true` hides anything still unverified.

   TEXT ACCENTS
   - Wrap words in {curly braces} inside headings to render them in the
     gold italic accent style, e.g. "of {Clean Energy.}"
   ========================================================================== */

/* ----------------------------------------------------------------- Types */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Milestone = {
  year: string;
  position: string;
  organization: string;
  achievement: string;
  description: string;
};

export type Statistic = {
  /** Verified number. Keep `null` until confirmed. */
  value: number | null;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Must be `true` for the number to be displayed and animated. */
  verified: boolean;
};

export type Highlight = {
  year: string;
  title: string;
  description: string;
  verified: boolean;
};

export type Service = {
  title: string;
  description: string;
  image: ImageAsset;
  url: string;
};

export type MediaType =
  | "Interview"
  | "Event"
  | "Award"
  | "Media Coverage"
  | "Public Appearance";

export type MediaItem = {
  type: MediaType;
  title: string;
  outlet: string;
  /** Display date, e.g. "March 2025". */
  date: string;
  /** Optional link to the source. Leave "" if there is none. */
  url: string;
  /** Only verified items are ever rendered. */
  verified: boolean;
};

/* -------------------------------------------------------------- Settings */

export const settings = {
  /** Show the branded loading screen on the first visit of a session. */
  showPreloader: true,
  /**
   * When `true`, anything still containing a [placeholder] or an unverified
   * figure is hidden from visitors. Set to `false` to see every editable slot.
   */
  hidePlaceholders: true,
};

/* ------------------------------------------------------------------ Site */

const resolveSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
};

export const site = {
  /** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://sathish.solarveedu.com). */
  url: resolveSiteUrl(),
  title: "Mr. Sathish — Founder, Chairman & Managing Director, Solar Veedu",
  description:
    "Mr. Sathish is the Founder, Chairman and Managing Director of Solar Veedu, an MNRE-empanelled solar company headquartered in Madurai, Tamil Nadu, guiding its renewable energy operations since 2016.",
  locale: "en_IN",
  keywords: [
    "Sathish Solar Veedu",
    "Solar Veedu Managing Director",
    "Solar Veedu Madurai",
    "rooftop solar Madurai",
    "solar company Tamil Nadu",
    "MNRE empanelled solar Madurai",
  ],
  /** Used for the footer copyright line. */
  copyrightYear: 2026,
};

/* ----------------------------------------------------------------- Brand */

export const brand = {
  /** Official Solar Veedu logo (from solarveedu.com), trimmed. */
  logo: { src: "/images/brand/logo.png", alt: "Solar Veedu", width: 173, height: 101 } satisfies ImageAsset,
  /** Round badge version of the logo. */
  badge: { src: "/images/brand/badge.png", alt: "Solar Veedu", width: 320, height: 320 } satisfies ImageAsset,
};

/* --------------------------------------------------------------- Profile */

export const profile = {
  name: "Sathish",
  /** Shown where a formal form of address reads better. */
  displayName: "Mr. Sathish",
  firstName: "Sathish",
  designation: "Founder, Chairman & Managing Director",
  /** Short form used in tight spaces. */
  shortDesignation: "Managing Director",
  company: "Solar Veedu",
  location: "Madurai, Tamil Nadu, India",
  /** Rendered across two lines. {braces} = gold italic accent. */
  headline: ["Leading the Future", "of {Clean Energy.}"],
  intro:
    "Founder, Chairman and Managing Director of Solar Veedu. Since 2016 he has built an MNRE-empanelled solar company from Madurai — delivering complete solar solutions for homes, businesses, farms and public infrastructure across Tamil Nadu and Puducherry.",
  /** Verified credentials shown under the hero buttons (from solarveedu.com). */
  credentials: ["MNRE-empanelled", "1000+ solar projects", "20+ districts", "Since 2016"],
  expertise: [
    "Renewable Energy",
    "Solar EPC",
    "Energy Storage",
    "Infrastructure",
    "Project Development",
    "Operations & Maintenance",
  ],
  portrait: {
    src: "/images/company/md-portrait.png",
    alt: "Mr. Sathish, Founder, Chairman and Managing Director of Solar Veedu",
    width: 1177,
    height: 1337,
  } satisfies ImageAsset,
  aboutPortrait: {
    src: "/images/company/md-portrait.png",
    alt: "Mr. Sathish, Founder, Chairman and Managing Director of Solar Veedu",
    width: 1177,
    height: 1337,
  } satisfies ImageAsset,
};

/* ----------------------------------------------------------------- About */

export const about = {
  lead: "Trained in Electrical Engineering and Business Management, Mr. Sathish has led Solar Veedu since founding it in 2016.",
  biography: [
    "Mr. Sathish, Founder, Chairman and Managing Director of Solar Veedu, has been guiding the company's renewable energy operations since 2016.",
    "Under his leadership, Solar Veedu has expanded its services across residential, commercial, agricultural and public infrastructure segments, providing complete solar solutions from consultation and engineering to installation and after-sales support.",
  ],
  leadershipBackground:
    "His educational background includes Electrical Engineering and Business Management. He leads across renewable energy, solar EPC, energy storage, infrastructure, project development, and operations & maintenance.",
  businessPhilosophy:
    "His focus on customer satisfaction, technical quality, transparent business practices and continuous innovation has contributed to the growth of Solar Veedu as a trusted renewable energy company.",
  renewableCommitment:
    "He continues to lead the organisation's expansion into solar power, energy storage, solar infrastructure, electric mobility and other sustainable technology solutions.",
  strengths: profile.expertise,
};

/* --------------------------------------------------------------- Journey */

export const journey: Milestone[] = [
  {
    year: "2016",
    position: "Founder, Chairman & Managing Director",
    organization: "Solar Veedu · Madurai",
    achievement: "Founded Solar Veedu",
    description:
      "Began guiding Solar Veedu's renewable energy operations from its head office in Madurai, Tamil Nadu.",
  },
  {
    year: "Growth",
    position: "Expanding across every segment",
    organization: "Solar Veedu",
    achievement: "Residential · Commercial · Agricultural · Public infrastructure",
    description:
      "Expanded Solar Veedu's services into complete solar solutions — from consultation and engineering to installation and after-sales support.",
  },
  {
    year: "Today",
    position: "Leading an MNRE-empanelled solar company",
    organization: "Solar Veedu · Tamil Nadu & Puducherry",
    achievement: "1000+ solar projects · 20+ service districts",
    description:
      "Supporting customers through the full project lifecycle: consultation, site inspection, system design, subsidy guidance, finance assistance, installation, net-meter documentation and after-sales support.",
  },
  {
    year: "Next",
    position: "Building what comes after the rooftop",
    organization: "Solar Veedu",
    achievement: "Energy storage · Solar infrastructure · Electric mobility",
    description:
      "Leading the organisation's expansion into energy storage, solar infrastructure, electric mobility and other sustainable technology solutions.",
  },
];

/* ---------------------------------------------------------------- Vision */

export const vision = {
  statement:
    "To become one of India's most trusted renewable energy brands by helping communities reduce electricity costs, achieve energy independence and transition towards a sustainable future.",
  mission:
    "To make clean and affordable solar energy accessible to every home, business, agricultural customer and institution through professional consultation, quality installation and dependable after-sales support.",
  image: {
    src: "/images/company/vision-sunrise.jpg",
    alt: "Solar panels facing the sunrise",
    width: 1341,
    height: 493,
  } satisfies ImageAsset,
  goal:
    "To expand reliable solar services across Tamil Nadu and neighbouring regions while maintaining high standards in engineering, customer service, safety, transparency and long-term system performance.",
  pillars: [
    {
      icon: "sun",
      title: "Project Development",
      text: "Consultation, energy analysis and detailed site assessment before the right system is recommended.",
    },
    {
      icon: "home",
      title: "Engineering & Installation",
      text: "Complete solar EPC — engineering, procurement, structural and electrical work, testing and commissioning.",
    },
    {
      icon: "leaf",
      title: "Operations & Maintenance",
      text: "Preventive and corrective maintenance that protects performance through the life of every plant.",
    },
  ] as { icon: "sun" | "home" | "leaf"; title: string; text: string }[],
};

/* --------------------------------------------------------------- Company */

const serviceImage = (file: string, alt: string, width: number, height: number): ImageAsset => ({
  src: `/images/services/${file}`,
  alt,
  width,
  height,
});

export const company = {
  name: "Solar Veedu",
  url: "https://solarveedu.com/",
  tagline: "Today's resource for a brighter tomorrow.",
  /** "Veedu" (வீடு) is the Tamil word for home. */
  nameMeaning: "Veedu means home in Tamil — and the home is where Solar Veedu begins.",
  overview:
    "Solar Veedu has been delivering reliable, affordable and professionally engineered renewable energy solutions since 2016. Headquartered in Madurai, it provides complete solar solutions for residential, commercial, agricultural and public infrastructure projects.",
  credentials: "MNRE-empanelled solar company serving Tamil Nadu and Puducherry.",
  services: [
    {
      title: "Residential Solar",
      description: "Rooftop solar for homes, with government subsidy guidance and net-meter documentation.",
      image: serviceImage("Residential-Solar.jpeg", "Elevated rooftop solar panel structure on a home terrace, with coconut palms behind", 1448, 1086),
      url: "https://solarveedu.com/solutions/residential-solar",
    },
    {
      title: "Commercial Solar",
      description: "Rooftop solar systems that cut electricity costs for businesses and industries.",
      image: serviceImage("Commercial-Solar.jpeg", "Solar panels on a commercial building roof", 500, 308),
      url: "https://solarveedu.com/solutions/commercial-solar",
    },
    {
      title: "Solar Water Pump",
      description: "Solar pumping for farms and agricultural customers.",
      image: serviceImage("Water-Pump-Solar.jpeg", "Solar panels connected to an agricultural water pump", 1536, 1024),
      url: "https://solarveedu.com/solutions/solar-water-pump",
    },
    {
      title: "Solar Street Light",
      description: "Solar-powered street and public lighting.",
      image: serviceImage("Street-Light-Solar.jpeg", "Row of solar-powered street lights along a road", 495, 495),
      url: "https://solarveedu.com/solutions/solar-street-light",
    },
    {
      title: "Solar CCTV Camera",
      description: "Solar power for security cameras, wherever they are needed.",
      image: serviceImage("Solar-CCTV-Camera.jpeg", "Solar panel powering a security camera on a pole", 779, 1000),
      url: "https://solarveedu.com/solutions/solar-cctv-camera",
    },
  ] satisfies Service[],
  /** Also offered, per the About page. */
  moreServices:
    "Also: on-grid, off-grid and hybrid systems, solar fencing, high-mast lighting, energy storage and customised renewable energy projects.",
  approach:
    "Solar Veedu supports customers through the complete project lifecycle — consultation, site inspection, system design, government subsidy guidance, finance assistance, installation, net-meter documentation and after-sales support.",
  presenceImage: {
    src: "/images/company/engineer-panels.jpg",
    alt: "Engineer inspecting solar panels at sunset",
    width: 1334,
    height: 538,
  } satisfies ImageAsset,
  headquarters: "Madurai, Tamil Nadu",
  address: "159C, Kamarajar Salai, Madurai – 625009",
  hours: "Monday – Saturday, 9 am – 5 pm",
  /** Factual coordinates of Madurai city, used as a design detail. */
  coordinates: "9.9252° N, 78.1198° E",
  /** Districts with published Solar Veedu projects (solarveedu.com/projects). */
  serviceAreas: [
    "Madurai",
    "Chennai",
    "Coimbatore",
    "Virudhunagar",
    "Sivaganga",
    "Ramanathapuram",
    "Theni",
    "Dindigul",
    "Tirunelveli",
    "Thoothukudi",
    "Tiruchirappalli",
    "Thanjavur",
    "Tiruvallur",
    "Mayiladuthurai",
    "Puducherry",
  ],
};

/* ---------------------------------------------------------- Achievements */

export const achievements: { stats: Statistic[]; highlights: Highlight[]; source: string } = {
  source: "Figures as published by Solar Veedu on solarveedu.com.",
  stats: [
    { value: 1000, suffix: "+", label: "Solar projects", verified: true },
    { value: 400, suffix: "+", label: "Happy customers", verified: true },
    { value: 20, suffix: "+", label: "Service districts", verified: true },
    { value: 13, suffix: "+", label: "Years of experience", verified: true },
  ],
  highlights: [
    {
      year: "MNRE",
      title: "MNRE-empanelled solar company",
      description: "Empanelled to serve customers across Tamil Nadu and Puducherry.",
      verified: true,
    },
    {
      year: "2016",
      title: "Founded Solar Veedu in Madurai",
      description: "Founder, Chairman and Managing Director since the company's first day.",
      verified: true,
    },
    {
      year: "210+",
      title: "Published project case studies",
      description: "Completed installations documented with photos and locations on solarveedu.com.",
      verified: true,
    },
  ],
};

/* ------------------------------------------------------------ Philosophy */

export const philosophy = {
  /** The four focus areas named on the Solar Veedu About page. */
  principles: [
    {
      title: "Customer satisfaction",
      text: "Timely guidance and transparent communication from the first enquiry to project completion.",
    },
    {
      title: "Technical quality",
      text: "Trusted panels, inverters, structures and components, installed to high engineering and safety standards.",
    },
    {
      title: "Transparent business practices",
      text: "Clear pricing, subsidy guidance and documentation customers can rely on.",
    },
    {
      title: "Continuous innovation",
      text: "Moving into energy storage, solar infrastructure and electric mobility as the sector grows.",
    },
  ],
  /** Only his own words — add verified quotes here. Hidden while empty. */
  quotes: [] as { text: string; context: string }[],
};

/* ----------------------------------------------------------------- Media */

/*
 * Only add verified interviews, events, awards, coverage and appearances.
 * Example:
 * { type: "Interview", title: "…", outlet: "…", date: "March 2025", url: "https://…", verified: true },
 */
export const media: MediaItem[] = [];

/* --------------------------------------------------------------- Contact */

export const contact = {
  /** Company email published on solarveedu.com. */
  email: "info@solarveedu.com",
  /** Managing Director line published on solarveedu.com. */
  phone: "+91 90879 77003",
  linkedin: "",
  instagram: "https://www.instagram.com/solarveedu",
  facebook: "https://www.facebook.com/profile.php?id=61570173810674",
  website: company.url,
  /**
   * Optional form backend (e.g. a Formspree / Getform endpoint URL).
   * If empty, the form opens the visitor's email app addressed to `email`.
   */
  formEndpoint: "",
  enquiryTypes: ["General enquiry", "Partnership", "Media & interviews", "Speaking invitation"],
};

/* ------------------------------------------------------------ Navigation */

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Vision", href: "#vision" },
  { label: "Solar Veedu", href: "#solar-veedu" },
  { label: "Contact", href: "#contact" },
];
