// Single source of truth for company facts, positioning, navigation and conversion paths.
// Every figure here is either taken from the public commercial register or derived from it.

export const company = {
  name: "Swisscoast AG",
  formerName: "Scenic Swisscoast GmbH",
  legalForm: "Aktiengesellschaft (Swiss stock corporation)",
  foundedYear: 2003,
  registeredOn: "8 August 2003",
  registeredOnIso: "2003-08-08",
  convertedYear: 2024,
  seat: "Freienbach, Canton of Schwyz",
  street: "Schindellegistrasse 73",
  postalCity: "8808 Pfäffikon SZ",
  country: "Switzerland",
  uid: "CHE-110.173.134",
  registerNumber: "CH-035.4.031.970-0",
  register: "Commercial Register of the Canton of Schwyz",
  registerUrl: "https://www.zefix.ch/en/search/entity/list/firm/715728",
  shareCapital: "CHF 100,000, fully paid in",
  shares: "1,000,000 registered shares",
  email: "office@swisscoast.ch",
  url: "https://swisscoast.org",
  linkedin: "https://www.linkedin.com/company/swisscoast/",
  x: "https://twitter.com/swisscoast",
} as const;

export const organizationId = `${company.url}/#organization`;
export const websiteId = `${company.url}/#website`;

/** Years in continuous operation, derived from the founding year so it never goes stale. */
export const yearsInOperation = (today: Date = new Date()): number =>
  today.getFullYear() - company.foundedYear;

export const claim = {
  headline:
    "Institutional DLT Infrastructure for Sovereign Assets, Public Utilities & Real-World Tokenization",
  tagline: "Engineered in Switzerland since 2003.",
  short:
    "Swisscoast AG builds institutional distributed-ledger infrastructure for sovereign assets, public utilities and real-world tokenization.",
} as const;

export interface Sector {
  number: string;
  title: string;
  description: string;
  examples: string[];
}

export const sectors: Sector[] = [
  {
    number: "01",
    title: "Municipalities & Governments",
    description:
      "Earmarked vouchers, subsidies and participation instruments that a council can explain, audit and budget for.",
    examples: ["Purpose-bound voucher schemes", "Earmarked subsidies", "Citizen participation in local projects"],
  },
  {
    number: "02",
    title: "Infrastructure & Utilities",
    description:
      "Financing and usage rights for energy, water and network operators, issued and serviced as ledger-based instruments.",
    examples: ["Project financing for energy and water works", "Digital concessions and usage rights", "Automated fee collection"],
  },
  {
    number: "03",
    title: "Financial Institutions & Issuers",
    description:
      "Issuance, compliance rules and Swiss-franc settlement for banks, issuers and arrangers bringing real-world assets on-chain.",
    examples: ["Ledger-based securities under Swiss law", "Token-level compliance controls", "Coupon and dividend servicing"],
  },
  {
    number: "04",
    title: "International Organizations & Foundations",
    description:
      "Traceable, rule-bound disbursement for UN bodies, NGOs and foundations with strict accountability requirements.",
    examples: ["Transparent fund flows", "Conditional disbursement", "Verifiable impact reporting"],
  },
];

export interface NavItem {
  label: string;
  to: string;
}

export const primaryNav: NavItem[] = [
  { label: "Solutions", to: "/services" },
  { label: "Technology", to: "/technology" },
  { label: "Case Study", to: "/case-studies/muri-bei-bern" },
  { label: "Insights", to: "/blog" },
  { label: "Briefings", to: "/briefings" },
  { label: "About", to: "/about" },
];

const mailto = (subject: string, lines: string[]): string =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

export interface ConversionPath {
  id: "partners" | "public-sector";
  audience: string;
  label: string;
  description: string;
  href: string;
}

/** The two audience-specific conversion paths that replace a generic contact e-mail. */
export const conversionPaths: ConversionPath[] = [
  {
    id: "partners",
    audience: "Partners & institutions",
    label: "Get in Touch as a Partner",
    description:
      "For banks, technology providers, foundations and other organisations interested in working with Swisscoast on public-sector and real-world-asset infrastructure.",
    href: mailto("Partnership enquiry", [
      "Organisation:",
      "Name and role:",
      "Area of interest:",
      "",
      "We would like to get in touch with Swisscoast.",
    ]),
  },
  {
    id: "public-sector",
    audience: "Issuers, utilities & public authorities",
    label: "Schedule a Public Sector / Infrastructure Consultation",
    description:
      "For municipalities, cantons, utilities and issuers planning a voucher scheme, an earmarked programme or a tokenized financing.",
    href: mailto("Request: Public sector / infrastructure consultation", [
      "Authority or organisation:",
      "Name and role:",
      "Planned project (e.g. voucher scheme, subsidy programme, bond, concession):",
      "Preferred dates:",
      "",
      "We would like to schedule a consultation with Swisscoast.",
    ]),
  },
];

export const conversionPath = (id: ConversionPath["id"]): ConversionPath =>
  conversionPaths.find((p) => p.id === id)!;

/** schema.org description of the company, sent with every page and written into index.html for crawlers without JavaScript. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Corporation",
  "@id": organizationId,
  name: company.name,
  legalName: company.name,
  alternateName: company.formerName,
  url: company.url,
  logo: `${company.url}/media-kit/swisscoast-logo.jpeg`,
  email: company.email,
  description: `${claim.short} A privately held, for-profit Swiss stock corporation, engineered in Switzerland since ${company.foundedYear}.`,
  slogan: `${claim.headline} — ${claim.tagline}`,
  foundingDate: company.registeredOnIso,
  taxID: company.uid,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: "Pfäffikon",
    addressRegion: "SZ",
    postalCode: "8808",
    addressCountry: "CH",
  },
  areaServed: ["CH", "EU"],
  knowsLanguage: ["de-CH", "en"],
  contactPoint: conversionPaths.map((path) => ({
    "@type": "ContactPoint",
    email: company.email,
    contactType: path.audience,
  })),
  sameAs: [company.registerUrl, company.linkedin, company.x],
  knowsAbout: [
    "Tokenization of public assets",
    "Ledger-based securities under the Swiss DLT Act",
    "Hedera Hashgraph",
    "Municipal voucher and payment systems",
    "Swiss-franc on-chain settlement",
    "Node infrastructure",
    "Real-world asset tokenization",
  ],
};

/** Canonical website identity referenced by every page's structured data. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: company.name,
  url: company.url,
  description: claim.short,
  inLanguage: "en",
  publisher: { "@id": organizationId },
};
