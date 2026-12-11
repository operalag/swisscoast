// Facts about the BIDI programme of the municipality of Muri bei Bern.
// Every statement is taken from a public source, which is linked next to it.

export interface Source {
  label: string;
  url: string;
}

export const muriSources = {
  programme: { label: "BIDI programme site, Muri bei Bern", url: "https://muri.swisscoast.org" },
  terms: { label: "BIDI platform terms (AGB), 20 May 2026", url: "https://muri.swisscoast.org/agb" },
  privacy: { label: "BIDI platform privacy notice", url: "https://muri.swisscoast.org/datenschutz" },
  merchants: { label: "BIDI merchant information", url: "https://muri.swisscoast.org/merchant/info" },
  businesses: { label: "Map of participating businesses", url: "https://muri.swisscoast.org/geschaefte" },
  association: { label: "Verein BIDI-Organisation", url: "https://bidigut.ch/" },
  natureAssociation: {
    label: "Natur- und Vogelschutzverein MuGüRü, 10 May 2026",
    url: "https://www.xn--nvv-mugr-d6ab.ch/2026/05/dein-engegement-wird-mit-bidi-verdankt/",
  },
  press: {
    label: "Digital Watch Observatory, 15 May 2026",
    url: "https://dig.watch/updates/swiss-town-introduces-blockchain-voucher",
  },
  ledger: { label: "BIDI token 0.0.10968080 on HashScan", url: "https://hashscan.io/mainnet/token/0.0.10968080" },
} satisfies Record<string, Source>;

export const muri = {
  path: "/case-studies/muri-bei-bern",
  name: "Muri bei Bern (BIDI)",
  headline: "A municipal voucher programme running on a public ledger",
  summary:
    "In Muri bei Bern, residents who volunteer for nature conservation receive BIDI biodiversity vouchers on their phone and spend them at participating local businesses. Swisscoast AG operates the platform.",
};

export interface CaseFact {
  label: string;
  value: string;
  detail: string;
  source: Source;
}

/** The four key points shown under the homepage hero and on the case-study page. */
export const muriKeyFacts: CaseFact[] = [
  {
    label: "Live operation",
    value: "Launched in May 2026, in operation",
    detail: "Launched as a pilot with the municipality, initially for one year, replacing an earlier paper voucher.",
    source: muriSources.press,
  },
  {
    label: "Acceptance points",
    value: "Local businesses accept BIDI",
    detail: "Shops, restaurants and services join online, receive a wallet automatically and take payment by QR code.",
    source: muriSources.businesses,
  },
  {
    label: "Swiss-franc parity",
    value: "1 BIDI = 1 CHF",
    detail: "Vouchers are denominated at par with the franc. According to the BIDI association, the municipality backs the vouchers issued in the pilot in francs.",
    source: muriSources.association,
  },
  {
    label: "Working with authorities",
    value: "A project of the municipality",
    detail: "Delivered by Swisscoast AG together with the Gemeinde Muri and Apps with Love AG, on Hedera.",
    source: muriSources.programme,
  },
];

export interface ScaleStep {
  stage: string;
  title: string;
  description: string;
  adds: string;
}

/** How the voucher architecture extends to larger public assets. */
export const scalingLadder: ScaleStep[] = [
  {
    stage: "In production",
    title: "Purpose-bound vouchers",
    description:
      "Value is issued for a defined purpose, held in a citizen wallet and redeemed with approved businesses. Roles, approvals and every movement are recorded.",
    adds: "Wallets, roles and approvals, acceptance network, public audit trail",
  },
  {
    stage: "Same architecture",
    title: "Earmarked subsidies and fees",
    description:
      "The same wallets, roles and rules carry larger flows: subsidies that can only be spent as intended, and fees or tariffs collected automatically.",
    adds: "Higher identity level, spending rules per programme, budget reporting",
  },
  {
    stage: "Same architecture",
    title: "Bonds and infrastructure participation",
    description:
      "The register entry becomes a ledger-based security under Swiss law. Investors hold a claim or a participation, serviced in francs on the same ledger.",
    adds: "Registration agreement, investor eligibility rules, custody, regulated partners",
  },
];

/** Real photo of Muri bei Bern (CC BY 4.0, attribution required wherever it is shown). */
export { default as muriPhotoAsset } from "@/assets/muri-aare-riverside.jpg.asset.json";
export const muriPhoto = {
  alt: "The Aare river at Muri bei Bern, with the riverside bath and the hillside houses of Muri behind it",
  width: 1920,
  height: 1402,
  credit: "Photo: Arkelin, “Aarebad Muri bei Bern von Westen” (2024)",
  license: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Aarebad_Muri_bei_Bern_von_Westen.jpg",
};
