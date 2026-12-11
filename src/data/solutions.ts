import type { Source } from "@/data/muri";

export const SOLUTION_PATH = "/solutions/public-asset-tokenization";

const DLT_ACT: Source = {
  label: "DLT Act, AS 2021 33 (Fedlex)",
  url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
};

export interface UseCase {
  id: string;
  number: string;
  title: string;
  summary: string;
  instrument: string;
  ledgerAdds: string[];
  legalAnchor: string;
  reference?: { text: string; source?: Source; to?: string };
}

/** The four public-sector and infrastructure use cases named in the solution category. */
export const useCases: UseCase[] = [
  {
    id: "municipal-bonds",
    number: "01",
    title: "Municipal & cantonal bonds",
    summary:
      "Public debt issued as a ledger-based security: the register keeps itself, denominations can be small enough for residents, and coupons are paid by rule rather than by file transfer.",
    instrument: "Bond or note issued as a ledger-based security",
    ledgerAdds: [
      "Holder register that is always current",
      "Coupon and redemption payments triggered automatically",
      "Smaller denominations for local participation",
    ],
    legalAnchor:
      "Art. 973d ff. Code of Obligations; borrowing approved under cantonal and municipal finance law as for any bond",
    reference: {
      text: "Swiss public issuers have already placed digital bonds on SIX Digital Exchange, including the Canton of Basel-Stadt (CHF 105 million, 2023) and the City of Lugano (CHF 100 million, 2024).",
      source: {
        label: "Canton of Basel-Stadt, 15 November 2023",
        url: "https://www.bs.ch/medienmitteilungen/fd/2023-basel-stadt-lanciert-erste-digitale-anleihe",
      },
    },
  },
  {
    id: "energy-water",
    number: "02",
    title: "Financing for energy & water works",
    summary:
      "Project bonds or participation rights for hydropower, district heating, water supply and grid upgrades, with servicing that can follow metered revenues.",
    instrument: "Project bond, participation certificate or share in a utility company",
    ledgerAdds: [
      "Distributions calculated from agreed revenue data",
      "Investor eligibility enforced at token level",
      "One register for the whole life of a long-dated asset",
    ],
    legalAnchor:
      "Claims and membership rights as ledger-based securities; shares where the articles of association allow it (Art. 622 CO)",
  },
  {
    id: "concessions",
    number: "03",
    title: "Digital concessions & usage rights",
    summary:
      "Concessions, permits and capacity rights recorded as register entries with a holder, a term and a fee schedule, so that the authority always knows who holds what and what is due.",
    instrument: "Non-transferable or conditionally transferable right with expiry",
    ledgerAdds: [
      "Term, conditions and fees attached to the right itself",
      "Fee collection and renewal reminders by rule",
      "Transfers only with the authority's approval",
    ],
    legalAnchor:
      "The concession remains an act of the competent authority under public law; the ledger records and administers it",
  },
  {
    id: "earmarked",
    number: "04",
    title: "Earmarked subsidies & voucher schemes",
    summary:
      "Public money that can only be spent for its intended purpose, with approved recipients and businesses, and a complete record for the audit office.",
    instrument: "Purpose-bound voucher or subsidy credit at par with the Swiss franc",
    ledgerAdds: [
      "Spending restricted to the approved purpose and network",
      "Issuance tied to a verified activity or entitlement",
      "Programme reporting without manual reconciliation",
    ],
    legalAnchor:
      "Designed as a voucher within a limited network; anti-money-laundering and deposit rules assessed per programme",
    reference: {
      text: "Live reference: the BIDI biodiversity vouchers of the municipality of Muri bei Bern.",
      to: "/case-studies/muri-bei-bern",
    },
  },
];

export interface SettlementFunction {
  title: string;
  description: string;
}

/** What a Swiss-franc settlement layer does for a tokenized public asset. */
export const settlementFunctions: SettlementFunction[] = [
  {
    title: "Delivery versus payment",
    description: "The asset and the francs change hands in one step, or not at all. No counterparty waits for the other leg.",
  },
  {
    title: "Interest and coupon payments",
    description: "On the payment date, every registered holder is paid according to the current register, without a paying-agent file.",
  },
  {
    title: "Dividend distribution",
    description: "Distributions from a utility or project company reach participants in proportion to their holding at the record date.",
  },
  {
    title: "Fee and tariff collection",
    description: "Concession fees, usage charges and tariffs are collected by rule and credited to the public account they belong to.",
  },
];

export interface LegalMapping {
  requirement: string;
  article: string;
  control: string;
}

/** The four statutory requirements of a securities ledger and the technical control that evidences each. */
export const ledgerRequirements: LegalMapping[] = [
  {
    requirement: "Creditors, but not the obligor, have the power of disposal over their rights by technical means",
    article: "Art. 973d para. 2 no. 1 CO",
    control:
      "Holder-controlled keys: only the holder's signature moves an entry. Compliance controls are configured so that they do not give the issuer the power to dispose of holders' rights.",
  },
  {
    requirement:
      "Integrity is protected against unauthorised alteration, for example through joint administration by several independent participants",
    article: "Art. 973d para. 2 no. 2 CO",
    control:
      "Entries are ordered and finalised by a public network operated by independent organisations. No single party, including the issuer and Swisscoast, can rewrite them.",
  },
  {
    requirement:
      "The content of the rights, the functioning of the ledger and the registration agreement are recorded in the ledger or in linked accompanying data",
    article: "Art. 973d para. 2 no. 3 CO",
    control:
      "Terms, registration agreement and a description of the ledger are fingerprinted and linked to the token, so every holder refers to the same documents.",
  },
  {
    requirement:
      "Creditors can view the information and entries concerning them and check the integrity of the ledger without the help of third parties",
    article: "Art. 973d para. 2 no. 4 CO",
    control:
      "Holders verify their own entries through public explorers and mirror nodes, independently of the issuer's systems.",
  },
];

export const dltActFacts = {
  adopted: "25 September 2020",
  firstInForce: "1 February 2021",
  fullyInForce: "1 August 2021",
  source: DLT_ACT,
};

export interface PlatformModule {
  title: string;
  description: string;
}

/** Reusable software modules. Those marked in the text as running in Muri are in production there. */
export const platformModules: PlatformModule[] = [
  {
    title: "Issuance & registry",
    description: "Creates instruments as native ledger assets with fixed or managed supply and keeps the holder register.",
  },
  {
    title: "Wallet & onboarding",
    description: "Password-free sign-in and automatic wallet creation, so citizens and businesses need no prior ledger knowledge.",
  },
  {
    title: "Roles & approvals",
    description: "Administrators, organisers, businesses and participants each see their own workspace; issuance follows an approval step.",
  },
  {
    title: "Acceptance & payments",
    description: "QR-code payments, a dashboard for businesses and franc-denominated value at par.",
  },
  {
    title: "Compliance rules",
    description: "Token-level controls for who may hold and transfer an instrument, applied where its legal nature requires them.",
  },
  {
    title: "Reporting & notarisation",
    description: "Transaction analytics for the programme owner and reports anchored on the ledger so they cannot be changed afterwards.",
  },
];

export interface CommercialModel {
  title: string;
  kind: "Recurring" | "Project";
  description: string;
}

/** How Swisscoast earns revenue. Confirmed by the company in December 2026. */
export const commercialModels: CommercialModel[] = [
  {
    title: "White-label platform licences",
    kind: "Recurring",
    description: "Authorities, utilities and issuers license the platform and run it under their own name and rules.",
  },
  {
    title: "Operation & hosting",
    kind: "Recurring",
    description: "Swisscoast operates the platform and the underlying infrastructure for the client as a managed service.",
  },
  {
    title: "Per-transaction fees",
    kind: "Recurring",
    description: "A fee on issuance, payment or redemption, so cost follows actual use of the programme.",
  },
  {
    title: "Project & advisory work",
    kind: "Project",
    description: "Structuring, integration and implementation for a specific issue or programme.",
  },
];

export interface EsgPoint {
  title: string;
  description: string;
  source?: Source;
}

export const esgPoints: EsgPoint[] = [
  {
    title: "From verified work to verified impact",
    description:
      "In Muri bei Bern a voucher only comes into existence when conservation work has been done and approved. The same pattern, evidence first and instrument second, is what a green bond needs for its use-of-proceeds and impact reporting.",
  },
  {
    title: "Green, social and sustainability bonds",
    description:
      "The Climate Bonds Initiative recorded about USD 1 trillion of aligned green, social, sustainability and sustainability-linked issuance in 2025. Issuers in this market must show where proceeds went and what they achieved.",
    source: {
      label: "Climate Bonds Initiative, Sustainable Debt Global State of the Market 2025",
      url: "https://www.climatebonds.net/files/documents/publications/Sustainable_Debt_2025_02B.pdf",
    },
  },
  {
    title: "Carbon certificates with a data trail",
    description:
      "Hedera's open-source Guardian framework supports digital measurement, reporting and verification, linking a certificate to the documents and approvals behind it. It records evidence; it does not replace the verifier.",
    source: { label: "Hedera Guardian documentation", url: "https://guardian.hedera.com/" },
  },
  {
    title: "A ledger with a small energy footprint",
    description:
      "An academic study with University College London researchers modelled Hedera at 0.00002 to 0.00004 kWh per transaction. An ESG instrument should not be issued on infrastructure that undermines its own purpose.",
    source: {
      label: "Platt et al., The Energy Footprint of Blockchain Consensus Mechanisms Beyond Proof-of-Work, 2022",
      url: "https://arxiv.org/pdf/2109.03667",
    },
  },
];
