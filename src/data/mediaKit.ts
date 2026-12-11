// Content of the media kit page and of the press PDF. Both are built from this file,
// so the download can never say something different from the site.
import { claim, company, conversionPaths, sectors } from "@/data/site";
import { infrastructureClaim, nodeHeadline } from "@/data/infrastructure";
import { muri } from "@/data/muri";

export const PRESS_PDF_PATH = "/swisscoast-media-kit.pdf";

export const boilerplate = `${company.name} builds institutional distributed-ledger infrastructure for sovereign assets, public utilities and real-world tokenization. The privately held Swiss stock corporation, founded in ${company.foundedYear} as ${company.formerName} and based in Pfäffikon SZ, operates the BIDI voucher platform of the municipality of Muri bei Bern, provides payment solutions for municipalities and runs nodes of a banking-grade infrastructure in a Swiss consortium ledger.`;

export const mediaKitFacts: [string, string][] = [
  ["Legal name", company.name],
  ["Legal form", company.legalForm],
  ["Founded", `${company.foundedYear} (as ${company.formerName})`],
  ["Offices", `${company.street}, ${company.postalCity}, ${company.country}`],
  ["UID", company.uid],
  ["Press contact", company.email],
];

export const usageGuidelines: string[] = [
  "Use the logo without distortion, recolouring or added effects.",
  "Keep clear space around the logo equal to at least half its height.",
  "Credit images as “Swisscoast AG”.",
  "Do not imply partnership or endorsement without written agreement.",
];

/** Everything the press PDF prints, in print order. */
export const pressPdfContent = () => ({
  company: company.name,
  website: company.url,
  headline: claim.headline,
  tagline: claim.tagline,
  boilerplate,
  facts: mediaKitFacts,
  sectors: sectors.map((sector) => ({ number: sector.number, title: sector.title, description: sector.description })),
  operations: {
    title: infrastructureClaim,
    items: [
      [nodeHeadline, "Nodes of a banking-grade infrastructure in a Swiss consortium ledger, sealed in Switzerland."],
      [
        "Payment solutions for municipalities",
        "Citizen wallets, QR-code payment at local businesses and one auditable record for the municipality.",
      ],
      [
        "Public asset tokenization",
        "Bonds, infrastructure financing, concessions and earmarked programmes as ledger-based instruments under Swiss law.",
      ],
    ] as [string, string][],
  },
  reference: { name: muri.name, headline: muri.headline, summary: muri.summary, url: `${company.url}${muri.path}` },
  requests: conversionPaths.map((path) => ({ audience: path.audience, label: path.label })),
  contact: company.email,
  guidelines: usageGuidelines,
  legal: `${company.name} is a privately held, for-profit Swiss stock corporation. It is a technology company and not a bank, securities firm or other supervised financial institution.`,
});

/** Stable text form of the PDF content. Its fingerprint is stored in the PDF to detect a stale download. */
export const pressPdfSource = (): string => JSON.stringify(pressPdfContent());
