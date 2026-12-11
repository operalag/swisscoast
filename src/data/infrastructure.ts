import type { Source } from "@/data/muri";

// Facts about SwissDLT are taken from the consortium's own website, swissdlt.tech (read in December 2026).

export const swissDltSources = {
  home: { label: "SwissDLT", url: "https://swissdlt.tech/" },
  about: { label: "SwissDLT, association and members", url: "https://swissdlt.tech/about.html" },
  network: { label: "SwissDLT, network facts", url: "https://swissdlt.tech/network.html" },
  useCases: { label: "SwissDLT, use cases", url: "https://swissdlt.tech/use-cases.html" },
  enterprise: { label: "SwissDLT, enterprise offer", url: "https://swissdlt.tech/enterprise.html" },
  bridge: { label: "SwissDLT documentation, bridges", url: "https://swissdlt.tech/docs.html#bridges" },
} satisfies Record<string, Source>;

/** The company's positioning phrase for its infrastructure business. */
export const infrastructureClaim = "Mission-critical infrastructure with jurisdictional integrity";

/** Wording chosen by the company for its node infrastructure. */
export const nodeHeadline = "Banking-grade node infrastructure";

export interface InfrastructureFact {
  title: string;
  description: string;
  source: Source;
}

export const nodeInfrastructure: InfrastructureFact[] = [
  {
    title: "Banking-grade nodes in a Swiss consortium",
    description:
      "Swisscoast AG operates nodes of a banking-grade infrastructure as a member of the Association of SwissDLT Node Operators, the organisations that run SwissDLT and govern the network.",
    source: swissDltSources.about,
  },
  {
    title: "Sealed in Switzerland",
    description:
      "SwissDLT is an Ethereum-compatible consortium ledger. Its signers all run in Switzerland and seal a block every four seconds, so the record stays under one jurisdiction.",
    source: swissDltSources.network,
  },
  {
    title: "Used by a bank and a city",
    description:
      "Since 2023, acrevis Bank has issued the vouchers of the city of Gossau on SwissDLT: one redemption record shared by bank, city and shops.",
    source: swissDltSources.useCases,
  },
  {
    title: "Bridge provided by Swisscoast",
    description:
      "Swisscoast provides the network's bridge to a public Ethereum network. It runs with published limits and a documented trust model.",
    source: swissDltSources.bridge,
  },
];

export interface InfrastructureSolution {
  title: string;
  description: string;
}

/** Solutions available on and around the consortium ledger, as described on swissdlt.tech. */
export const infrastructureSolutions: InfrastructureSolution[] = [
  {
    title: "A dedicated ledger for your organisation",
    description:
      "Your own Ethereum-compatible chain with your signers and your governance, set up by the consortium with testing, compliance work and operations by several independent operators.",
  },
  {
    title: "Managed node operations",
    description:
      "Signer and archive nodes with monitoring and recovery, hosted in Switzerland. The consortium lists this as an offer in preparation.",
  },
  {
    title: "Tools that come with the network",
    description:
      "Explorer and open data, file timestamping without uploading the file, token issuance and a bridge to public networks.",
  },
  {
    title: "Shared records for several parties",
    description:
      "Regional vouchers, product provenance and verifiable evidence: records that several organisations share and none should own alone.",
  },
];

export interface MunicipalPayment {
  title: string;
  description: string;
}

export const municipalPayments: MunicipalPayment[] = [
  {
    title: "Citizen wallet without the jargon",
    description: "Residents sign in with a link sent by e-mail. A wallet is created for them in the background.",
  },
  {
    title: "Payment at the counter by QR code",
    description: "Businesses display a code; customers scan it and pay in vouchers valued at par with the franc.",
  },
  {
    title: "A workspace for every role",
    description: "The municipality approves and audits, organisers issue, businesses see their receipts in real time.",
  },
  {
    title: "One record for the audit office",
    description: "Every issuance and payment is on one ledger. Reports can be anchored so they cannot be changed afterwards.",
  },
];

/** Strategic priority stated by the company in December 2026. */
export const strategicPriority = {
  title: "Quantum-resistant encryption combined with sovereign infrastructure",
  description:
    "Public assets are issued for decades. The keys that protect them must outlast today's cryptography, and the infrastructure that runs them must remain under a jurisdiction the issuer chooses.",
  pillars: [
    {
      title: "Quantum-resistant encryption",
      description:
        "Preparing signatures and key management for post-quantum standards, so that long-dated public instruments stay secure as cryptography changes.",
    },
    {
      title: "Sovereign infrastructure",
      description:
        "Nodes, data and operations located and governed in a jurisdiction of the client's choice, with Switzerland as the home base.",
    },
    {
      title: "Both, together",
      description:
        "Long-lived encryption on infrastructure with jurisdictional integrity: the combination that mission-critical public systems require.",
    },
  ],
};
