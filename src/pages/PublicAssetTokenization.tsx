import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import StackDiagram from "@/components/site/StackDiagram";
import TextLink from "@/components/site/TextLink";
import {
  commercialModels,
  dltActFacts,
  esgPoints,
  ledgerRequirements,
  platformModules,
  settlementFunctions,
  SOLUTION_PATH,
  useCases,
} from "@/data/solutions";
import { infrastructureClaim } from "@/data/infrastructure";

const anchors = [
  ["Use cases", "#use-cases"],
  ["Franc settlement", "#settlement"],
  ["Swiss legal framework", "#legal-framework"],
  ["Tokenization stack", "#stack"],
  ["Green infrastructure", "#esg"],
  ["Platform & commercial model", "#platform"],
];

const PublicAssetTokenization = () => {
  return (
    <>
      <Seo
        title="Public Asset Tokenization in Switzerland | Swisscoast AG"
        description="Tokenize municipal bonds, energy and water infrastructure, concessions and earmarked programmes under the Swiss DLT Act with Swisscoast AG."
        path={SOLUTION_PATH}
        keywords="municipal bond tokenization, tokenized infrastructure financing, digital concessions, earmarked subsidies, Swiss DLT Act compliance, ledger-based securities, Registerwertrechte, Kommunalanleihe Tokenisierung, Tokenisierung Energie Wasser, green bond tokenization"
        breadcrumbs={[
          { name: "Solutions", path: "/services" },
          { name: "Public Asset Tokenization", path: SOLUTION_PATH },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Infrastructure & Public Asset Tokenization",
          serviceType: "Tokenization of public-sector and infrastructure assets",
          provider: { "@id": "https://swisscoast.org/#organization" },
          areaServed: "CH",
          audience: {
            "@type": "Audience",
            audienceType: "Municipalities, cantons, utilities, financial institutions and issuers",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Use cases",
            itemListElement: useCases.map((useCase) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: useCase.title, description: useCase.summary },
            })),
          },
        }}
      />
      <PageHero
        backdrop="zurich"
        eyebrow="SOLUTIONS · MAIN CATEGORY"
        title="Infrastructure & Public Asset Tokenization"
        lead="A bond, a stake in a waterworks, a concession and a subsidy are all rights that someone holds and someone owes. Swisscoast puts those rights on a ledger that keeps the register, enforces the rules and settles in Swiss francs."
      >
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {anchors.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="label-caps rounded-full border border-primary/30 px-4 py-2 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section id="use-cases" ariaLabel="Use cases">
        <SectionHeading
          eyebrow="USE CASES"
          title="Four instruments for the state and for infrastructure operators"
          lead="Each one exists on paper today. The ledger changes how the instrument is registered, serviced and audited, not who is allowed to issue it."
        />
        <div className="space-y-6 sm:space-y-8">
          {useCases.map((useCase) => (
            <article
              key={useCase.id}
              id={useCase.id}
              className="scroll-mt-24 rounded-lg border border-border bg-card p-6 sm:p-10 shadow-elegant"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-5">
                  <span className="label-caps text-primary">{useCase.number}</span>
                  <h3 className="text-2xl sm:text-3xl font-light heading-tight mt-3">{useCase.title}</h3>
                  <p className="mt-5 text-muted-foreground leading-relaxed">{useCase.summary}</p>
                  {useCase.reference && (
                    <div className="mt-6 rounded-md bg-secondary px-5 py-4 text-sm text-secondary-foreground leading-relaxed">
                      {useCase.reference.text}
                      {useCase.reference.source && (
                        <span className="block mt-2">
                          <SourceNote source={useCase.reference.source} />
                        </span>
                      )}
                      {useCase.reference.to && (
                        <span className="block mt-1">
                          <TextLink to={useCase.reference.to}>Read the case study</TextLink>
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <dl className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-6 content-start">
                  <div className="sm:col-span-2">
                    <dt className="label-caps text-muted-foreground mb-2">Instrument</dt>
                    <dd className="leading-relaxed">{useCase.instrument}</dd>
                  </div>
                  <div>
                    <dt className="label-caps text-muted-foreground mb-2">What the ledger adds</dt>
                    <dd>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {useCase.ledgerAdds.map((item) => (
                          <li key={item} className="flex gap-3 leading-relaxed">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="label-caps text-muted-foreground mb-2">Legal anchor</dt>
                    <dd className="text-sm text-muted-foreground leading-relaxed">{useCase.legalAnchor}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="settlement" tone="ocean" ariaLabel="Swiss-franc on-chain settlement">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label-caps text-sky mb-4">SETTLEMENT LAYER</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">
              The franc on the same ledger as the asset
            </h2>
            <div className="mt-6 space-y-5 text-base sm:text-lg text-snow/80 leading-relaxed">
              <p>
                A tokenized bond whose coupon still travels by bank file has only been half digitised. The value of
                tokenization appears when the cash leg settles where the asset lives.
              </p>
              <p>
                Swisscoast has engineered Swiss-franc stablecoins since 2018. That experience is the settlement layer
                for tokenized public and infrastructure assets: the part that pays, collects and redeems.
              </p>
            </div>
            <div className="mt-8">
              <TextLink to="/blog/chf-on-chain-settlement-layer" onDark>
                Briefing note: Swiss-franc on-chain settlement
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {settlementFunctions.map((item) => (
              <div key={item.title} className="rounded-lg border border-snow/20 bg-snow/5 p-6 backdrop-blur">
                <h3 className="text-xl font-light mb-3">{item.title}</h3>
                <p className="text-sm text-snow/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="legal-framework" ariaLabel="Swiss DLT Act compliance">
        <SectionHeading
          eyebrow="SWISS LEGAL FRAMEWORK"
          title="Ledger-based securities under the Swiss DLT Act"
          lead={
            <>
              Parliament adopted the DLT Act on {dltActFacts.adopted}. Since {dltActFacts.firstInForce} the Code of
              Obligations recognises ledger-based securities (Registerwertrechte): rights that exist and are transferred
              only through a securities ledger. The remaining provisions, including insolvency protection, have applied
              since {dltActFacts.fullyInForce}.
            </>
          }
        />

        <ul className="md:hidden space-y-4" aria-label="Statutory requirements of a securities ledger and how each is evidenced">
          {ledgerRequirements.map((row) => (
            <li key={row.article} className="rounded-lg border border-border bg-card p-5 text-sm">
              <p className="label-caps text-primary mb-2">{row.article}</p>
              <p className="leading-relaxed">{row.requirement}</p>
              <p className="label-caps text-muted-foreground mt-5 mb-2">How the architecture evidences it</p>
              <p className="text-muted-foreground leading-relaxed">{row.control}</p>
            </li>
          ))}
        </ul>

        <div className="hidden md:block rounded-lg border border-border overflow-hidden">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">
              The four statutory requirements of a securities ledger and the technical control that evidences each
            </caption>
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                <th scope="col" className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wide w-[42%]">
                  What the law requires of the ledger
                </th>
                <th scope="col" className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wide">
                  How the architecture evidences it
                </th>
              </tr>
            </thead>
            <tbody>
              {ledgerRequirements.map((row) => (
                <tr key={row.article} className="border-t border-border align-top">
                  <td className="px-5 py-5 leading-relaxed">
                    {row.requirement}
                    <span className="block mt-2 text-xs text-muted-foreground">{row.article}</span>
                  </td>
                  <td className="px-5 py-5 text-muted-foreground leading-relaxed">{row.control}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <SourceNote source={dltActFacts.source} />
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 sm:gap-8">
          <SurfaceCard>
            <h3 className="text-xl font-light heading-tight mb-4">Fractional ownership, stated precisely</h3>
            <p className="text-muted-foreground leading-relaxed">
              Investors hold fractions of a claim or of a participation: a bond, a share in the project company, an
              entitlement to revenue. They do not hold a fraction of the dam or the pipe. The physical asset stays with
              the issuer or its project company, and the documents say so.
            </p>
          </SurfaceCard>
          <SurfaceCard>
            <h3 className="text-xl font-light heading-tight mb-4">Protection if a custodian fails</h3>
            <p className="text-muted-foreground leading-relaxed">
              Under Art. 242a of the Debt Enforcement and Bankruptcy Act, crypto-based assets held by a custodian are
              separated from the bankrupt estate if they are kept available for the client at all times and are
              allocated to the client individually or to a pool in which the client's share is identifiable. The custody
              design decides whether this protection applies.
            </p>
          </SurfaceCard>
        </div>

        <p className="mt-8 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          This overview shows how the architecture is designed to evidence each statutory requirement. Whether a specific
          instrument qualifies as a ledger-based security, and which offering and anti-money-laundering rules apply, is
          determined for each issue by the issuer's legal counsel. Swisscoast is a technology company and not a supervised
          financial institution.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
          <TextLink to="/blog/ledger-based-securities-registerwertrechte-guide">Regulatory guide: ledger-based securities</TextLink>
          <TextLink to="/blog/blueprint-municipal-infrastructure-tokenization-dlt-act">Blueprint for municipalities</TextLink>
        </div>
      </Section>

      <Section id="stack" tone="sky" ariaLabel="Tokenization stack">
        <SectionHeading
          eyebrow="TOKENIZATION STACK"
          title="From the asset to redemption, in four stages"
          lead="Select a stage to see what happens, what is recorded on the ledger, which control applies and who is involved."
        />
        <StackDiagram />
      </Section>

      <Section id="esg" ariaLabel="ESG and green infrastructure">
        <SectionHeading
          eyebrow="ESG & GREEN INFRASTRUCTURE"
          title="From biodiversity vouchers to green bonds"
          lead="Sustainable public infrastructure is financed on the strength of evidence. The model that rewards verified conservation work in Muri bei Bern is the small-scale version of what a green bond or a carbon certificate needs."
        />
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {esgPoints.map((point) => (
            <SurfaceCard key={point.title} className="flex flex-col">
              <h3 className="text-xl font-light heading-tight mb-4">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed flex-1">{point.description}</p>
              {point.source && <SourceNote source={point.source} className="mt-5" />}
            </SurfaceCard>
          ))}
        </div>
        <div className="mt-8">
          <TextLink to="/blog/green-bonds-carbon-credits-verifiable-impact">
            Briefing note: verifiable impact for sustainable public infrastructure
          </TextLink>
        </div>
      </Section>

      <Section id="platform" tone="muted" ariaLabel="Platform and commercial model">
        <SectionHeading
          eyebrow="PLATFORM & COMMERCIAL MODEL"
          title="Reusable modules, recurring revenue"
          lead={`Swisscoast does not rebuild a platform for every client. The same modules serve a voucher scheme and a bond issue, and they are licensed, operated or charged per transaction. ${infrastructureClaim}.`}
        />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <h3 className="label-caps text-primary mb-6">Software modules</h3>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
              {platformModules.map((module) => (
                <div key={module.title}>
                  <h4 className="text-lg font-medium text-foreground mb-2">{module.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{module.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
              Wallet and onboarding, roles and approvals, acceptance and payments, and reporting and notarisation are in
              production in the{" "}
              <Link to="/case-studies/muri-bei-bern" className="text-primary underline underline-offset-4">
                Muri bei Bern programme
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-5">
            <h3 className="label-caps text-primary mb-6">How Swisscoast earns revenue</h3>
            <ul className="space-y-4">
              {commercialModels.map((model) => (
                <li key={model.title} className="rounded-lg border border-border bg-card p-5 shadow-elegant">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h4 className="text-lg font-medium text-foreground">{model.title}</h4>
                    <span className="label-caps text-primary shrink-0">{model.kind}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ConversionPaths
        title="Plan an issue or a programme"
        lead="Public bodies and issuers start with a consultation. Partners can reach us directly."
      />
    </>
  );
};

export default PublicAssetTokenization;
