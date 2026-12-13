// Institutional content hub: whitepapers, blueprints and regulatory guides.
// Article bodies live as Markdown in src/content/insights and are imported as raw text.

import blueprintMunicipalInfrastructureTokenizationDltAct from "@/content/insights/blueprint-municipal-infrastructure-tokenization-dlt-act.md?raw";
import chfOnChainSettlementLayer from "@/content/insights/chf-on-chain-settlement-layer.md?raw";
import choosingALedgerForPublicInfrastructure from "@/content/insights/choosing-a-ledger-for-public-infrastructure.md?raw";
import digitalLocalCurrenciesEarmarkedVouchersPublicSector from "@/content/insights/digital-local-currencies-earmarked-vouchers-public-sector.md?raw";
import greenBondsCarbonCreditsVerifiableImpact from "@/content/insights/green-bonds-carbon-credits-verifiable-impact.md?raw";
import ledgerBasedSecuritiesRegisterwertrechteGuide from "@/content/insights/ledger-based-securities-registerwertrechte-guide.md?raw";
import { sovereignResearch } from "@/data/sovereignResearch";

export type InsightType = "REPORT" | "CASE STUDY" | "BLUEPRINT" | "REGULATORY GUIDE" | "BRIEFING NOTE";
export type InsightCategory =
  | "PUBLIC FINANCE"
  | "REGULATION"
  | "SETTLEMENT"
  | "SUSTAINABILITY"
  | "TECHNOLOGY";

export interface InsightSource {
  label: string;
  url: string;
}

export interface Insight {
  id: string;
  title: string;
  /** Concise search-result title; the full title remains the article headline. */
  seoTitle: string;
  excerpt: string;
  type: InsightType;
  category: InsightCategory;
  /** ISO date of publication. */
  date: string;
  readTime: string;
  audience: string;
  keyTakeaways: string[];
  sources: InsightSource[];
  /** Generate a branded, same-origin PDF from this article's content. */
  pdf?: boolean;
  /** Markdown (with tables) without the title. */
  body: string;
}

const unsorted: Insight[] = [
  ...sovereignResearch,
  {
    id: "blueprint-municipal-infrastructure-tokenization-dlt-act",
    title:
      "How Swiss Municipalities Can Tokenize Infrastructure Projects under the DLT Act",
    seoTitle: "Municipal Tokenization Under the Swiss DLT Act | Swisscoast",
    excerpt:
      "A practical framework for connecting municipal borrowing authority, ledger-based securities and Swiss-franc settlement, from political mandate to redemption.",
    type: "BLUEPRINT",
    category: "PUBLIC FINANCE",
    date: "2026-12-02",
    readTime: "10 min read",
    audience:
      "Municipal finance directors, utility CFOs and public-infrastructure investors",
    keyTakeaways: [
      "Tokenisation changes the representation of financing rights, not the authority to borrow.",
      "Identify the issuer, repayment source and investor rights before selecting a ledger.",
      "Municipal and cantonal prospectus treatment must not be assumed to be identical.",
      "Settlement, custody and redemption need tested arrangements before issuance.",
    ],
    sources: [
      {
        label:
          "Fedlex — Federal Act adapting federal law to developments in distributed ledger technology",
        url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
      },
      {
        label:
          "Canton Zurich — Model municipal constitution with commentary, April 2025",
        url: "https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/politik-staat/gemeinden/gemeindeorganisation/mugo/versammlungsgemeinden/mugo_versg_mit-kommentar.pdf",
      },
      {
        label: "Canton Bern — Municipal finance guidance, HRM2",
        url: "https://www.gemeinden.dij.be.ch/content/dam/gemeinden_dij/dokumente/de/arbeitshilfen/Gemeindefinanzen/arbeitshilfe%20gemeindefinanzen%20gesamtdokument-de.pdf",
      },
      {
        label: "Fedlex — Financial Services Act, Articles 35–38",
        url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/cc/2019/758/20261001/en/pdf-a/fedlex-data-admin-ch-eli-cc-2019-758-20261001-en-pdf-a.pdf",
      },
      {
        label: "City of Lugano — Second digitally native bond, February 2024",
        url: "https://www.lugano.ch/dam/jcr:fd40b8f5-d295-4bcb-990b-d825f3e46d46/20240207-cs-secondo-bond-digitale.pdf",
      },
      {
        label: "Canton Basel-Stadt — First digital bond, 15 November 2023",
        url: "https://www.bs.ch/medienmitteilungen/fd/2023-basel-stadt-lanciert-erste-digitale-anleihe",
      },
      {
        label:
          "SIX Digital Exchange — Basel-City and Zurich bond settlement, 4 December 2023",
        url: "https://www.prnewswire.com/news-releases/swiss-cantons-basel-city-and-zurich-pioneer-the-settlement-of-digital-bonds-transactions-in-snbs-swiss-franc-wcbdc-on-six-digital-exchange-302003630.html",
      },
      {
        label:
          "Swiss National Bank — Extension and expansion of Project Helvetia, 30 June 2025",
        url: "https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630",
      },
    ],
    body: blueprintMunicipalInfrastructureTokenizationDltAct,
  },
  {
    id: "chf-on-chain-settlement-layer",
    title:
      "Swiss-Franc On-Chain Settlement, the Missing Layer for Tokenized Public Assets",
    seoTitle: "Swiss-Franc On-Chain Settlement | Swisscoast AG",
    excerpt:
      "A decision framework for Swiss-franc settlement: wholesale central bank money, bank-led payment instructions, private stablecoins and purpose-bound vouchers.",
    type: "BRIEFING NOTE",
    category: "SETTLEMENT",
    date: "2026-10-21",
    readTime: "10 min read",
    audience:
      "Municipal treasurers, utility CFOs, bank payment heads and infrastructure investors",
    keyTakeaways: [
      "The security and cash legs need a single, documented settlement design.",
      "Helvetia remains a pilot rather than a commitment to permanent wholesale CBDC.",
      "The SBA’s 2025 proof of concept represented payment instructions, not a new form of money.",
      "Private stablecoins and vouchers require separate analysis of claims, access and redemption.",
    ],
    sources: [
      {
        label:
          "Swiss National Bank — Extension and expansion of Project Helvetia, 30 June 2025",
        url: "https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630",
      },
      {
        label:
          "Swiss Bankers Association — The Deposit Token: September 2025 results report",
        url: "https://www.swissbanking.ch/_Resources/Persistent/7/9/e/a/79ea024daa9834c99fc299db5d5f69c4317525a2/20250916_Ergebnisbericht%20PoC%20Deposit%20Token_EN_FINAL.pdf",
      },
      {
        label: "FINMA — Guidance 06/2024: Stablecoins, 26 July 2024",
        url: "https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf",
      },
      {
        label:
          "Fedlex — Federal Act adapting federal law to developments in distributed ledger technology",
        url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
      },
    ],
    body: chfOnChainSettlementLayer,
  },
  {
    id: "choosing-a-ledger-for-public-infrastructure",
    title:
      "Choosing a Ledger for Public Infrastructure: Finality, Fee Predictability and Governance",
    seoTitle: "Choosing a Ledger for Public Infrastructure | Swisscoast AG",
    excerpt:
      "A procurement framework for comparing ledger finality, fees, governance, security and portability, with a reusable weighted evaluation template.",
    type: "BRIEFING NOTE",
    category: "TECHNOLOGY",
    date: "2026-10-08",
    readTime: "9 min read",
    audience:
      "Public procurement teams, regulated issuers, utility CFOs and technology risk officers",
    keyTakeaways: [
      "Distinguish protocol finality from legal settlement finality and application completion.",
      "USD-denominated fees improve forecasting but do not guarantee a fixed franc budget.",
      "Compare governance authority and remedies, not decentralisation labels alone.",
      "Require tested recovery, reconciled exports and credible supplier-exit arrangements.",
    ],
    sources: [
      {
        label: "Ethereum — Proof-of-stake (PoS)",
        url: "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/",
      },
      {
        label: "Hedera — Why Build on Hedera?",
        url: "https://docs.hedera.com/learn/getting-started/why-hedera",
      },
      {
        label:
          "Hong Kong Monetary Authority — HKSAR Government’s Inaugural Tokenised Green Bond Offering",
        url: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2023/02/20230216-3/",
      },
      {
        label: "Ethereum — Gas and fees",
        url: "https://ethereum.org/en/developers/docs/gas/",
      },
      {
        label: "Hedera — Fee Model",
        url: "https://docs.hedera.com/learn/core-concepts/fee-model",
      },
      {
        label: "Hedera — Fees",
        url: "https://docs.hedera.com/hedera/networks/mainnet/fees",
      },
      {
        label: "Hedera — Token Service",
        url: "https://docs.hedera.com/hedera/sdks-and-apis/sdks/token-service",
      },
      {
        label:
          "Original research authors — The energy consumption of Proof-of-Stake systems: Replication and expansion",
        url: "https://arxiv.org/html/2302.00627v3",
      },
    ],
    body: choosingALedgerForPublicInfrastructure,
  },
  {
    id: "digital-local-currencies-earmarked-vouchers-public-sector",
    title:
      "Digital Local Currencies and Earmarked Vouchers in the Public Sector",
    seoTitle: "Digital Local Currencies & Public Vouchers | Swisscoast AG",
    excerpt:
      "A municipal blueprint for purpose-bound digital vouchers: policy design, Swiss legal questions, financial controls and the BIDI example in Muri bei Bern.",
    type: "BLUEPRINT",
    category: "PUBLIC FINANCE",
    date: "2026-11-26",
    readTime: "10 min read",
    audience:
      "Municipal finance directors, programme owners and public-sector procurement teams",
    keyTakeaways: [
      "Define the entitlement and public purpose before selecting the technology.",
      "A restricted merchant network does not by itself resolve Swiss AML classification.",
      "Separate voucher issuance, outstanding obligations and franc settlement in the control model.",
      "BIDI illustrates recognition and local redemption, not independently measured ecological impact.",
    ],
    sources: [
      {
        label:
          "City of Vienna — Das geht aufs Haus: Stadt Wien legt Gutscheine für Restaurant-Besuche auf",
        url: "https://presse.wien.gv.at/2020/05/13/das-geht-aufs-haus-stadt-wien-legt-gutscheine-fuer-restaurant-besuche-auf",
      },
      {
        label: "BIDI platform — Biodiversitäts-Gutscheine",
        url: "https://muri.swisscoast.org",
      },
      {
        label: "BIDI platform — Allgemeine Geschäftsbedingungen (20 May 2026)",
        url: "https://muri.swisscoast.org/agb",
      },
      {
        label: "Verein BIDI-Organisation — BIDI: Biodiversität sichtbar machen",
        url: "https://www.bidigut.ch/",
      },
      {
        label:
          "Natur- und Vogelschutzverein MuGüRü — Dein Engegement wird mit BIDI verdankt",
        url: "https://www.xn--nvv-mugr-d6ab.ch/2026/05/dein-engegement-wird-mit-bidi-verdankt/",
      },
      {
        label:
          "FINMA — Circular 2011/1: Tätigkeit als Finanzintermediär nach GwG",
        url: "https://www.finma.ch/de/~/media/finma/dokumente/dokumentencenter/myfinma/rundschreiben/finma-rs-2011-01-01-01-2017.pdf",
      },
      {
        label:
          "Federal Department of Finance — Änderung der Bankenverordnung (Fintech): Erläuterungen",
        url: "https://www.newsd.admin.ch/newsd/message/attachments/49033.pdf",
      },
      {
        label: "FDPIC — Tasks: data protection",
        url: "https://www.edoeb.admin.ch/en/tasks-data-protection",
      },
    ],
    body: digitalLocalCurrenciesEarmarkedVouchersPublicSector,
  },
  {
    id: "green-bonds-carbon-credits-verifiable-impact",
    title:
      "From Biodiversity Vouchers to Green Bonds: Verifiable Impact for Sustainable Public Infrastructure",
    seoTitle: "Biodiversity Vouchers & Green Bonds | Swisscoast AG",
    excerpt:
      "How public issuers can connect sustainable expenditure, digital evidence and independent review—without confusing a ledger record with verified environmental impact.",
    type: "BRIEFING NOTE",
    category: "SUSTAINABILITY",
    date: "2026-11-05",
    readTime: "10 min read",
    audience:
      "Public issuers, utility CFOs, sustainable-finance teams and infrastructure investors",
    keyTakeaways: [
      "Separate allocation of proceeds, completed activity and measured environmental outcomes.",
      "Digital issuance does not replace green-bond frameworks or independent review.",
      "Shared ledgers can preserve evidence provenance but cannot validate faulty source data.",
      "Energy estimates need dated assumptions and a whole-application assessment.",
    ],
    sources: [
      {
        label:
          "Climate Bonds Initiative — Sustainable Debt Global State of the Market 2024",
        url: "https://www.climatebonds.net/files/documents/publications/Climate-Bonds_Sustainable_Debt_2024_Global-State-of-the-Market_24-Sep-2025.pdf",
      },
      {
        label:
          "Swiss Federal Finance Administration — Green Bond Framework, July 2022",
        url: "https://www.efv.admin.ch/dam/en/sd-web/Fm3xDBwolhAZ/Beilage-01-Rahmenwerk-gruene-Eidg-Anleihen-e.pdf",
      },
      {
        label: "ICMA — Green Bond Principles",
        url: "https://www.icmagroup.org/sustainable-finance/the-principles-guidelines-and-handbooks/green-bond-principles-gbp/",
      },
      {
        label:
          "European Commission — Getting ready for the European green bond standard: Stakeholder workshop",
        url: "https://finance.ec.europa.eu/events/getting-ready-european-green-bond-standard-stakeholder-workshop-2024-10-22_en",
      },
      {
        label: "BIDI platform — Biodiversitäts-Gutscheine",
        url: "https://muri.swisscoast.org",
      },
      {
        label: "BIDI platform — Allgemeine Geschäftsbedingungen (20 May 2026)",
        url: "https://muri.swisscoast.org/agb",
      },
      {
        label: "Verein BIDI-Organisation — BIDI: Biodiversität sichtbar machen",
        url: "https://www.bidigut.ch/",
      },
      {
        label:
          "Natur- und Vogelschutzverein MuGüRü — Dein Engegement wird mit BIDI verdankt",
        url: "https://www.xn--nvv-mugr-d6ab.ch/2026/05/dein-engegement-wird-mit-bidi-verdankt/",
      },
      {
        label: "ICVCM — The Core Carbon Principles",
        url: "https://icvcm.org/core-carbon-principles/",
      },
      {
        label: "Hedera Guardian — Documentation",
        url: "https://guardian.hedera.com/",
      },
      {
        label:
          "Hong Kong Monetary Authority — HKSAR Government’s Inaugural Tokenised Green Bond Offering",
        url: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2023/02/20230216-3/",
      },
      {
        label:
          "Hong Kong Monetary Authority — HKSAR Government’s Digital Green Bonds Offering",
        url: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/02/20240207-6/",
      },
      {
        label:
          "Original research authors — The energy consumption of Proof-of-Stake systems: Replication and expansion",
        url: "https://arxiv.org/html/2302.00627v3",
      },
    ],
    body: greenBondsCarbonCreditsVerifiableImpact,
  },
  {
    id: "ledger-based-securities-registerwertrechte-guide",
    title:
      "Ledger-Based Securities (Registerwertrechte) for Public Issuers and Infrastructure Operators",
    seoTitle: "Ledger-Based Securities Guide | Swisscoast AG",
    excerpt:
      "A requirement-by-requirement guide to ledger-based securities, with practical controls for issuance, transfer, custody and investor protection.",
    type: "REGULATORY GUIDE",
    category: "REGULATION",
    date: "2026-11-12",
    readTime: "11 min read",
    audience:
      "Public issuers, utility legal teams, bank product heads and infrastructure investors",
    keyTakeaways: [
      "A qualifying ledger and a registration agreement are both necessary.",
      "Ledger-based rights do not convey ownership of the underlying physical infrastructure.",
      "Custodian insolvency segregation is conditional and does not eliminate issuer credit risk.",
      "The legal requirements need demonstrable technical and organisational controls.",
    ],
    sources: [
      {
        label:
          "Fedlex — Federal Act adapting federal law to developments in distributed ledger technology",
        url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
      },
      {
        label:
          "Federal Council — Partial commencement of DLT bill, 11 December 2020",
        url: "https://www.admin.ch/en/nsb?id=81563",
      },
      {
        label: "Fedlex — Financial Services Act, Articles 35–38",
        url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/cc/2019/758/20261001/en/pdf-a/fedlex-data-admin-ch-eli-cc-2019-758-20261001-en-pdf-a.pdf",
      },
      {
        label: "FINMA — First DLT trading facility licence, 18 March 2025",
        url: "https://www.finma.ch/en/news/2025/03/20250318-mm-dlt-handelssystem/",
      },
      {
        label: "FINMA — Guidance 06/2024: Stablecoins, 26 July 2024",
        url: "https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf",
      },
    ],
    body: ledgerBasedSecuritiesRegisterwertrechteGuide,
  },
];

/** Newest first. */
export const insights: Insight[] = [...unsorted].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const insightCategories: InsightCategory[] = Array.from(
  new Set(insights.map((i) => i.category)),
);

export const findInsight = (id: string | undefined): Insight | undefined =>
  insights.find((i) => i.id === id);

export const formatInsightDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
