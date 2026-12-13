import sourceAsset from "@/assets/rwa-source-report.pdf.asset.json";
import legalSettlement from "@/content/insights/sovereign-tokenization-legal-settlement.md?raw";
import regionalValue from "@/content/insights/sovereign-tokenization-regional-value.md?raw";
import operatingModel from "@/content/insights/public-asset-tokenization-operating-model.md?raw";
import muriCase from "@/content/insights/muri-bidi-public-value-case-study.md?raw";
import { company } from "@/data/site";
import type { Insight, InsightSource } from "@/data/insights";

export const sovereignResearchSource: InsightSource = {
  label: "Supplied research synthesis — Tokenisierung von Real-World Assets (RWA) & Staatlichen Vermögenswerten, December 2026, GBI-RWA-2026-Q4 (original PDF; authorship not independently established)",
  url: new URL(sourceAsset.url, company.url).href,
};
const dlt: InsightSource = {
  label: "Fedlex — Federal Act adapting federal law to developments in distributed ledger technology",
  url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
};
const snb: InsightSource = {
  label: "Swiss National Bank — Extension and expansion of Project Helvetia, 30 June 2025",
  url: "https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630",
};
const hkma: InsightSource = {
  label: "Hong Kong Monetary Authority — HKSAR Government’s Digital Green Bonds Offering, 7 February 2024",
  url: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/02/20240207-6/",
};
const association: InsightSource = { label: "Verein BIDI-Organisation — Programme, activity records and redemption model", url: "https://bidigut.ch/" };

export const sovereignResearch: Insight[] = [
  {
    id: "sovereign-tokenization-legal-settlement",
    title: "Sovereign Asset Tokenization: Rights, Settlement and Institutional Readiness",
    seoTitle: "Sovereign Assets: Rights & Settlement | Swisscoast AG",
    excerpt: "A legal-first decision framework for public issuers: define the right, design the cash leg and test institutional access before committing to a ledger.",
    type: "REPORT",
    category: "REGULATION",
    date: "2026-12-13",
    readTime: "6 min read",
    audience: "Public issuers, municipal finance directors and institutional operations teams",
    keyTakeaways: [
      "The enforceable right and authority to issue come before the ledger.",
      "Linked delivery and payment do not remove issuer credit or operational risk.",
      "Helvetia’s extension is not a commitment to permanent wholesale CBDC.",
      "A readiness decision needs evidence for access, recovery and lifecycle cost.",
    ],
    sources: [sovereignResearchSource, dlt, snb, hkma],
    pdf: true,
    body: legalSettlement,
  },
  {
    id: "sovereign-tokenization-regional-value",
    title: "Where Public-Sector Tokenization Creates Value: A Jurisdiction-Aware Framework",
    seoTitle: "Public-Sector Tokenization Value Framework | Swisscoast AG",
    excerpt: "How to distinguish settlement coordination, programme participation and record integrity without relying on global market forecasts or one-size-fits-all architectures.",
    type: "REPORT",
    category: "PUBLIC FINANCE",
    date: "2026-12-13",
    readTime: "6 min read",
    audience: "Government strategy teams, public-sector procurement leads and international organisations",
    keyTakeaways: [
      "Start with a specific local constraint, not a regional growth narrative.",
      "Financial access, civic participation and activity recognition are different objectives.",
      "A trustworthy ledger cannot replace enforceable rights or competent public authority.",
      "Transfer questions from precedents; do not transplant their success metrics.",
    ],
    sources: [sovereignResearchSource, snb, association, dlt, hkma],
    pdf: true,
    body: regionalValue,
  },
  {
    id: "public-asset-tokenization-operating-model",
    title: "Operating Public-Asset Tokenization: Controls, Evidence and Service Continuity",
    seoTitle: "Public-Asset Tokenization Operating Model | Swisscoast AG",
    excerpt: "A lifecycle operating model for accountable issuance, recovery, reconciliation and provider exit, with a clear boundary between digital records and external evidence.",
    type: "REPORT",
    category: "TECHNOLOGY",
    date: "2026-12-13",
    readTime: "6 min read",
    audience: "Utility executives, technology risk officers and public infrastructure programme owners",
    keyTakeaways: [
      "Separate approval, issuance, operation, evidence verification and payment responsibilities.",
      "Rehearse exceptions and provider exit, not just successful transactions.",
      "A durable record does not independently verify an environmental outcome.",
      "Measure completed business processes against a documented baseline.",
    ],
    sources: [sovereignResearchSource, dlt, snb, hkma],
    pdf: true,
    body: operatingModel,
  },
  {
    id: "muri-bidi-public-value-case-study",
    title: "Muri bei Bern: What a Biodiversity Voucher Programme Teaches About Public-Value Infrastructure",
    seoTitle: "Muri BIDI Public-Value Case Study | Swisscoast AG",
    excerpt: "An evidence-bounded BIDI case study applying sovereign-tokenization questions to local recognition, merchant acceptance and franc redemption—without conflating vouchers with securities.",
    type: "CASE STUDY",
    category: "SUSTAINABILITY",
    date: "2026-12-13",
    readTime: "6 min read",
    audience: "Municipal programme owners, public utility teams and institutional partners",
    keyTakeaways: [
      "BIDI connects recognition of nature-conservation work with local voucher spending.",
      "Programme statements and independent impact evidence must stay distinct.",
      "Public support, activity recognition and platform operation are separate responsibilities.",
      "A voucher is not a security; financing requires a separate legal and operational design.",
    ],
    sources: [
      sovereignResearchSource,
      association,
      { label: "BIDI platform — Muri bei Bern programme and delivery organisations", url: "https://muri.swisscoast.org" },
      { label: "BIDI platform — General terms, 20 May 2026", url: "https://muri.swisscoast.org/agb" },
      dlt,
    ],
    pdf: true,
    body: muriCase,
  },
];
