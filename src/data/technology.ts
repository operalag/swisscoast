import type { Source } from "@/data/muri";

export interface StackStage {
  id: string;
  step: string;
  title: string;
  short: string;
  summary: string;
  activities: string[];
  onLedger: string;
  control: string;
  parties: string[];
  output: string;
}

/** End-to-end tokenization process for institutional issuers. */
export const stackStages: StackStage[] = [
  {
    id: "origination",
    step: "01",
    title: "Asset origination & SPV structuring",
    short: "Origination",
    summary:
      "The asset, its cash flows and its legal wrapper are defined before anything is issued. The technology follows the structure, not the other way round.",
    activities: [
      "Define the asset and the cash flows that service the instrument",
      "Choose the issuer: the authority itself, a utility company or a project vehicle",
      "Draft terms and the registration agreement",
      "Obtain the approvals required under public and corporate law",
    ],
    onLedger: "Nothing moves yet. Terms and the registration agreement are prepared and fingerprinted so they can be linked to the instrument.",
    control: "Resolutions and approvals are referenced in the issuance documentation.",
    parties: ["Issuer", "Legal counsel", "Arranger", "Auditor"],
    output: "Term sheet, registration agreement, approved structure",
  },
  {
    id: "minting",
    step: "02",
    title: "Smart-contract minting & compliance rules",
    short: "Minting & rules",
    summary:
      "The instrument is created on the ledger with its supply rule and the conditions under which it may be held and transferred.",
    activities: [
      "Create the instrument as a native ledger asset or, where the logic requires it, as a smart contract",
      "Fix the supply rule: one-off, capped or managed",
      "Configure who may hold the instrument and when transfers are allowed",
      "Link the terms and the registration agreement to the instrument",
    ],
    onLedger: "Token creation and configuration, using the ledger's token service and its standard controls for eligibility, freeze and pause.",
    control: "Eligibility and transfer rules are enforced by the ledger itself, not by a back-office check after the fact.",
    parties: ["Issuer", "Swisscoast", "Legal counsel"],
    output: "Instrument on the ledger with linked documentation",
  },
  {
    id: "custody",
    step: "03",
    title: "Custody & KYC/AML",
    short: "Custody & identity",
    summary:
      "Investors are identified at the level the instrument requires, and holdings are kept so that they stay the investor's property if an intermediary fails.",
    activities: [
      "Identify investors through the issuer or a regulated intermediary",
      "Admit verified wallets to the instrument",
      "Offer self-custody or custody with a supervised provider",
      "Keep holdings individually attributable to each investor",
    ],
    onLedger: "Eligibility status per wallet. Personal data stays off the ledger; only the fact that a wallet is admitted is recorded.",
    control: "Identity level is set per instrument: from an e-mail-verified wallet for vouchers to full identification for securities.",
    parties: ["Investors", "Bank or custodian", "Issuer"],
    output: "Admitted holders, custody arrangement, screening record",
  },
  {
    id: "settlement",
    step: "04",
    title: "Secondary market & redemption settlement",
    short: "Trading & redemption",
    summary:
      "The instrument changes hands between eligible holders, is serviced in francs over its life and is redeemed and cancelled at maturity.",
    activities: [
      "Transfers between admitted holders, on a licensed venue where the law requires one",
      "Delivery versus payment against Swiss francs",
      "Coupons, dividends and fees paid by rule",
      "Redemption at maturity and cancellation of the instrument",
    ],
    onLedger: "Transfers with finality in seconds, scheduled payments, redemption and burn.",
    control: "Every movement is visible to the holder and the issuer and can be reported to auditors and supervisors.",
    parties: ["Investors", "Trading venue", "Paying agent", "Issuer"],
    output: "Settled trades, serviced payments, redeemed instrument",
  },
];

export interface HederaReason {
  title: string;
  claim: string;
  detail: string;
  source: Source;
}

const FEES: Source = { label: "Hedera documentation, fee schedule", url: "https://docs.hedera.com/networks/fees" };

/** Why Swisscoast builds on Hedera. Facts as published by the cited sources, read in December 2026. */
export const hederaReasons: HederaReason[] = [
  {
    title: "Deterministic finality in seconds",
    claim: "3 to 5 seconds, then final",
    detail:
      "Once a transaction has a consensus timestamp it cannot be reorganised. A payment or transfer is settled, not merely likely to stay settled.",
    source: { label: "Hedera documentation", url: "https://docs.hedera.com/evm/overview/why-hedera-for-evm" },
  },
  {
    title: "Fees fixed in US dollars",
    claim: "USD 0.001 per token transfer",
    detail:
      "Network fees are set in dollars and published in a schedule, so the cost of a programme can be budgeted in francs years ahead instead of depending on a fee auction.",
    source: FEES,
  },
  {
    title: "Proven fault tolerance",
    claim: "Asynchronous Byzantine fault tolerance",
    detail:
      "The hashgraph consensus algorithm has a machine-checked proof of asynchronous Byzantine fault tolerance, completed at Carnegie Mellon University.",
    source: {
      label: "Hedera, 17 October 2018",
      url: "https://hedera.com/blog/coq-proof-completed-by-carnegie-mellon-professor-confirms-hashgraph-consensus-algorithm-is-asynchronous-byzantine-fault-tolerant/",
    },
  },
  {
    title: "Governed by named organisations",
    claim: "A council of up to 39 members",
    detail:
      "The network is governed by the Hedera Council, whose members serve limited terms and include Google, IBM, Deutsche Telekom, EDF, Nomura and the London School of Economics.",
    source: { label: "Hedera Council", url: "https://hederacouncil.org/" },
  },
  {
    title: "Open-source code base",
    claim: "Hosted by the Linux Foundation",
    detail:
      "The complete source code was contributed to Linux Foundation Decentralized Trust as project Hiero in 2024, so the technology does not depend on a single vendor.",
    source: {
      label: "LF Decentralized Trust, 16 September 2024",
      url: "https://www.lfdecentralizedtrust.org/announcements/hedera-becomes-founding-premier-member-of-linux-foundation-decentralized-trust",
    },
  },
  {
    title: "A Swiss ecosystem next door",
    claim: "The Hashgraph Association, Freienbach SZ",
    detail:
      "The Hashgraph Association is a Swiss non-profit association seated in the same municipality as Swisscoast. The two organisations conducted market research on a digital Swiss currency in 2023.",
    source: { label: "The Hashgraph Association, articles of association", url: "https://www.hashgraph.swiss/policies/articles-of-association" },
  },
];

/** What an institutional buyer should weigh. Stated plainly rather than left for due diligence to find. */
export const hederaLimits: string[] = [
  "Consensus nodes are operated by council members. The network is public to use, but not open for anyone to validate.",
  "Fees are quoted in dollars but paid in HBAR, so an operator keeps a working balance and manages that exposure.",
  "The council sets the fee schedule and can change it.",
];

export interface SecurityPrinciple {
  title: string;
  description: string;
  evidence?: { text: string; source: Source };
}

export const securityPrinciples: SecurityPrinciple[] = [
  {
    title: "Native assets before custom code",
    description:
      "Wherever possible, instruments are created with the ledger's own token service instead of bespoke contract code. Less custom code means less that can go wrong.",
    evidence: {
      text: "The BIDI voucher in Muri bei Bern is a native token with a fixed supply and no administrative, supply, freeze or wipe key. Nobody, including Swisscoast, can alter it.",
      source: { label: "BIDI token on HashScan", url: "https://hashscan.io/mainnet/token/0.0.10968080" },
    },
  },
  {
    title: "No personal data on the ledger",
    description:
      "A public ledger cannot forget. Names, e-mail addresses and identity documents therefore stay in conventional systems; the ledger holds wallet addresses and fingerprints only.",
    evidence: {
      text: "Stated in the privacy notice of the BIDI platform.",
      source: { label: "BIDI privacy notice", url: "https://muri.swisscoast.org/datenschutz" },
    },
  },
  {
    title: "Swiss and European data protection law",
    description:
      "Platforms are operated under the revised Swiss Federal Act on Data Protection, in force since 1 September 2023, and the GDPR where it applies. For public bodies the cantonal data protection regime is assessed as well.",
  },
  {
    title: "Data location agreed with each client",
    description:
      "Where client data is hosted, and under which jurisdiction, is defined contractually with each client before a platform goes into operation.",
  },
  {
    title: "Identity at the right level",
    description:
      "A voucher needs a verified e-mail address; a security needs an identified investor. Platforms connect to external identity providers, and the Swiss state e-ID is designed for use by public and private services once its trust infrastructure is in operation.",
    evidence: {
      text: "The Federal Council expects the e-ID trust infrastructure to be introduced in 2027.",
      source: { label: "Federal Chancellery, 4 December 2026", url: "https://www.bk.admin.ch/en/newnsb/ig0xCrG9CHIh" },
    },
  },
  {
    title: "No tracking",
    description:
      "Citizen-facing platforms work without tracking cookies and without third-party analytics. Only the session data needed to run the service is stored.",
    evidence: {
      text: "Stated in the privacy notice of the BIDI platform.",
      source: { label: "BIDI privacy notice", url: "https://muri.swisscoast.org/datenschutz" },
    },
  },
];
