import type { Source } from "@/data/muri";

export interface Milestone {
  year: string;
  title: string;
  description: string;
  source?: Source;
}

/** Company milestones since 2003. Each entry is backed by a public record or a contemporary report. */
export const milestones: Milestone[] = [
  {
    year: "2003",
    title: "Founded as Scenic Swisscoast GmbH",
    description:
      "Entered in the Swiss commercial register on 8 August 2003 as a software company for databases, reporting and online platforms.",
    source: { label: "Commercial register (Zefix)", url: "https://www.zefix.ch/en/search/entity/list/firm/715728" },
  },
  {
    year: "2017",
    title: "Smart contract for UNICEF",
    description:
      "Realised an Ethereum smart contract that forwarded the proceeds of a charity auction to UNICEF's own smart contract, reported at the time as the first UNICEF Ethereum smart contract.",
    source: {
      label: "Fintechnews Switzerland, 29 August 2017",
      url: "https://fintechnews.ch/blockchain_bitcoin/weltweit-erster-blockchain-vertrag-fur-unicef-kommt-aus-der-schweiz/12068/",
    },
  },
  {
    year: "2018",
    title: "Swiss-franc stablecoin engineering begins",
    description:
      "Start of continuous engineering work on Swiss-franc stablecoins and franc-denominated settlement on public ledgers.",
  },
  {
    year: "2023",
    title: "Research on a digital Swiss currency",
    description:
      "Conducted a market study on the needs and concerns around a digital Swiss currency together with the Hedera Hashgraph Association.",
    source: { label: "digitalswissfranc.ch", url: "https://digitalswissfranc.ch/" },
  },
  {
    year: "2024",
    title: "Conversion into Swisscoast AG",
    description:
      "Converted from a limited liability company into a stock corporation, renamed Swisscoast AG and moved its registered seat to Freienbach, Canton of Schwyz, with offices in Pfäffikon SZ.",
    source: { label: "Commercial register (Zefix)", url: "https://www.zefix.ch/en/search/entity/list/firm/715728" },
  },
  {
    year: "2026",
    title: "Municipal voucher programme goes live",
    description:
      "The municipality of Muri bei Bern launches BIDI, a biodiversity voucher programme on Hedera, with Swisscoast AG as platform operator.",
    source: {
      label: "Digital Watch Observatory, 15 May 2026",
      url: "https://dig.watch/updates/swiss-town-introduces-blockchain-voucher",
    },
  },
];
