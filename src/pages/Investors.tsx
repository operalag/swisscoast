import Seo from "@/components/Seo";
import ConversionPaths, { ConversionButton } from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";
import { strategicPriority } from "@/data/infrastructure";
import { milestones } from "@/data/milestones";
import type { Source } from "@/data/muri";
import { company, conversionPath } from "@/data/site";
import { commercialModels } from "@/data/solutions";

interface ThesisPoint {
  title: string;
  statement: string;
  evidence: string;
  source?: Source;
}

const thesis: ThesisPoint[] = [
  {
    title: "Tokenization is moving from pilot to issuance",
    statement:
      "Forecasts differ because definitions differ, but they point the same way: a growing share of financial assets will be issued and held on ledgers.",
    evidence:
      "Citi Institute's base case of June 2026 sees USD 5.5 trillion of tokenized financial assets by 2030, within a range of USD 2.7 to 8.2 trillion.",
    source: {
      label: "Citi Institute, Tokenization 2030, June 2026",
      url: "https://www.citigroup.com/rcs/citigpa/storage/public/Citi_Institute_GPS_Report_Tokenization_2030.pdf",
    },
  },
  {
    title: "Public issuers have already started",
    statement:
      "In Switzerland, cantons and cities have placed digital bonds on regulated infrastructure since 2023. Tokenized public debt is a precedent, not a proposal.",
    evidence:
      "Among them: the Canton of Basel-Stadt with CHF 105 million in 2023 and the City of Lugano with CHF 100 million in 2024, both on SIX Digital Exchange.",
    source: {
      label: "City of Lugano, 7 February 2024",
      url: "https://www.lugano.ch/dam/jcr:fd40b8f5-d295-4bcb-990b-d825f3e46d46/20240207-cs-secondo-bond-digitale.pdf",
    },
  },
  {
    title: "The segment below the capital market is unserved",
    statement:
      "Benchmark-size bonds have their infrastructure. Municipalities, utilities and earmarked programmes that are too small for it, or too specific, do not. This is the segment Swisscoast builds for.",
    evidence:
      "The live reference is a municipal programme: voucher issuance, payment at local businesses and public audit trail in Muri bei Bern.",
  },
  {
    title: "Swiss law gives the instrument legal standing",
    statement:
      "Ledger-based securities have been part of the Code of Obligations since 2021. A claim or participation that meets these rules has the transfer and good-faith protections of a security, and the law defines how assets in custody are treated if a custodian fails.",
    evidence: "DLT Act adopted on 25 September 2020, in force in two steps on 1 February and 1 August 2021.",
    source: {
      label: "DLT Act, AS 2021 33 (Fedlex)",
      url: "https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf",
    },
  },
  {
    title: "Sustainable infrastructure needs evidence",
    statement:
      "Green and sustainability-labelled debt is issued on the strength of use-of-proceeds and impact reporting. A ledger that links evidence to the instrument addresses exactly that requirement.",
    evidence:
      "The Climate Bonds Initiative recorded about USD 1 trillion of aligned green, social, sustainability and sustainability-linked issuance in 2025.",
    source: {
      label: "Climate Bonds Initiative, Global State of the Market 2025",
      url: "https://www.climatebonds.net/files/documents/publications/Sustainable_Debt_2025_02B.pdf",
    },
  },
  {
    title: "Infrastructure revenue, not consulting hours",
    statement:
      "Once a platform runs a programme, revenue recurs for as long as the programme runs: licences, operation and transaction fees. Public programmes and long-dated instruments run for years.",
    evidence: "Swisscoast's revenue models are listed below.",
  },
];

const governance: [string, string][] = [
  ["Legal form", `${company.legalForm}, converted from a limited liability company in March ${company.convertedYear}`],
  ["Registered seat", `${company.seat}; offices at ${company.street}, ${company.postalCity}`],
  ["Share capital", `${company.shareCapital}, divided into ${company.shares}`],
  ["Representation", "The company is represented by its board of directors. Signatures are joint: two are required to bind the company."],
  ["Corporate purpose", "Production and distribution of software products, advice in this field, and related information technology services."],
  ["Ownership", "Privately held. The company has no listed securities."],
  ["Register", `${company.register}, UID ${company.uid}`],
];

const partners = [
  {
    title: "Infrastructure and equity investors",
    description: "Investors who want exposure to the infrastructure layer of public-sector and real-world-asset tokenization.",
  },
  {
    title: "Banks, custodians and arrangers",
    description: "Regulated partners for issuance, custody, investor identification and distribution of ledger-based instruments.",
  },
  {
    title: "Utilities and municipal associations",
    description: "Operators and associations that can bring a first instrument or programme to several members at once.",
  },
  {
    title: "Law firms and auditors",
    description: "Advisers who structure issues and need a technical counterpart that can evidence each legal requirement.",
  },
];

const Investors = () => {
  const investorPath = conversionPath("investors");
  return (
    <>
      <Seo
        title="Investors & Strategic Partners — RWA and GovTech Tokenization Thesis | Swisscoast AG"
        description="Investment thesis, company milestones since 2003, governance of the stock corporation and strategic roadmap of Swisscoast AG: institutional infrastructure for public-sector and real-world-asset tokenization."
        path="/investors"
        keywords="RWA tokenization investment, GovTech tokenization Switzerland, infrastructure tokenization investors, Swisscoast AG investors, tokenization thesis, strategic partners DLT infrastructure"
      />
      <PageHero
        eyebrow="INVESTORS & STRATEGIC PARTNERS"
        title="The infrastructure layer for tokenized public assets"
        lead={`${company.name} is a privately held Swiss stock corporation. This page sets out why we believe public-sector and real-world-asset tokenization is an infrastructure market, where the company stands and where it is going.`}
      >
        <ConversionButton path={investorPath} className="w-full sm:w-auto" />
      </PageHero>

      <Section id="thesis" ariaLabel="Investment thesis">
        <SectionHeading
          eyebrow="INVESTMENT THESIS"
          title="Six reasons this is an infrastructure market"
          lead="Market figures are quoted from the named publications. They are forecasts and market data, not statements about Swisscoast's own revenue."
        />
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {thesis.map((point, index) => (
            <SurfaceCard key={point.title} className="flex flex-col">
              <span className="label-caps text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl sm:text-2xl font-light heading-tight mt-3 mb-4">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.statement}</p>
              <p className="mt-5 pt-5 border-t border-border text-sm leading-relaxed flex-1">{point.evidence}</p>
              {point.source && <SourceNote source={point.source} className="mt-3" />}
            </SurfaceCard>
          ))}
        </div>
      </Section>

      <Section id="position" tone="ocean" ariaLabel="Where Swisscoast stands">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label-caps text-sky mb-4">WHERE SWISSCOAST STANDS</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">
              Mission-critical infrastructure with jurisdictional integrity
            </h2>
            <ul className="mt-8 space-y-4 text-snow/85 leading-relaxed">
              <li className="border-l-2 border-sky pl-4">A municipal programme in production, operated by Swisscoast.</li>
              <li className="border-l-2 border-sky pl-4">Nodes of a banking-grade infrastructure in a Swiss consortium ledger.</li>
              <li className="border-l-2 border-sky pl-4">Payment solutions for municipalities.</li>
              <li className="border-l-2 border-sky pl-4">Swiss-franc stablecoin engineering since 2018.</li>
              <li className="border-l-2 border-sky pl-4">A software company since {company.foundedYear}.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
              <TextLink to="/case-studies/muri-bei-bern" onDark>
                The Muri bei Bern case
              </TextLink>
              <TextLink to="/technology#infrastructure" onDark>
                Node infrastructure
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="label-caps text-sky mb-6">HOW SWISSCOAST EARNS REVENUE</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {commercialModels.map((model) => (
                <div key={model.title} className="rounded-lg border border-snow/20 bg-snow/5 p-6 backdrop-blur">
                  <span className="label-caps text-sky">{model.kind}</span>
                  <h3 className="text-xl font-light mt-3 mb-3">{model.title}</h3>
                  <p className="text-sm text-snow/80 leading-relaxed">{model.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="milestones" ariaLabel="Company milestones">
        <SectionHeading
          eyebrow="MILESTONES"
          title={`A company record since ${company.foundedYear}`}
          lead="Each entry is backed by a public register or a contemporary report."
        />
        <ol className="relative border-l border-border ml-3 space-y-10">
          {milestones.map((milestone) => (
            <li key={milestone.year} className="relative pl-8 sm:pl-12">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
              <div className="grid sm:grid-cols-12 gap-2 sm:gap-8">
                <p className="sm:col-span-2 text-2xl font-light text-primary tabular-nums">{milestone.year}</p>
                <div className="sm:col-span-10 max-w-3xl">
                  <h3 className="text-xl font-light heading-tight">{milestone.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{milestone.description}</p>
                  {milestone.source && <SourceNote source={milestone.source} className="mt-3" />}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="governance" tone="sky" ariaLabel="Governance">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="GOVERNANCE"
              title="Structure of the stock corporation"
              lead="All particulars can be checked in the public commercial register."
              className="mb-8"
            />
            <TextLink href={company.registerUrl}>Commercial register entry</TextLink>
          </div>
          <dl className="lg:col-span-8 rounded-lg bg-card border border-border shadow-elegant divide-y divide-border">
            {governance.map(([label, value]) => (
              <div key={label} className="grid sm:grid-cols-12 gap-2 sm:gap-6 px-6 py-5">
                <dt className="sm:col-span-4 label-caps text-primary pt-1">{label}</dt>
                <dd className="sm:col-span-8 leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="roadmap" ariaLabel="Strategic roadmap">
        <SectionHeading eyebrow="STRATEGIC ROADMAP" title={strategicPriority.title} lead={strategicPriority.description} />
        <div className="grid md:grid-cols-3 gap-6">
          {strategicPriority.pillars.map((pillar, index) => (
            <SurfaceCard key={pillar.title}>
              <span className="label-caps text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl sm:text-2xl font-light heading-tight mt-3 mb-4">{pillar.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
            </SurfaceCard>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          The roadmap describes the company's strategic direction for the coming two to three years. It is not a forecast
          and may change.
        </p>
      </Section>

      <Section id="partners" tone="muted" ariaLabel="Strategic partners">
        <SectionHeading
          eyebrow="STRATEGIC PARTNERS"
          title="Who we want to talk to"
          lead="Tokenized public assets need regulated and institutional partners around the technology."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {partners.map((partner) => (
            <div key={partner.title}>
              <h3 className="text-lg font-medium text-foreground mb-2">{partner.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{partner.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <ConversionPaths
        only="investors"
        title="Request the investor deck and the RWA thesis"
        lead="Tell us who you are and what you are looking at. We respond with the deck and the thesis in full."
      />

      <section className="bg-background py-10" aria-label="Important notice">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="max-w-4xl mx-auto text-xs text-muted-foreground leading-relaxed">
            Important notice: this page is for information only. It is not a prospectus, not an offer and not a
            solicitation to subscribe for or purchase shares or other securities of {company.name} in any jurisdiction,
            and it is not investment advice. Market figures are taken from the cited third-party publications, which
            Swisscoast has not independently verified; forecasts may not materialise. Forward-looking statements reflect
            current intentions and may change.
          </p>
        </div>
      </section>
    </>
  );
};

export default Investors;
