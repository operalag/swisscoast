import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import Sectors from "@/components/home/Sectors";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";
import { infrastructureClaim, municipalPayments, nodeHeadline, nodeInfrastructure } from "@/data/infrastructure";
import { commercialModels, SOLUTION_PATH, useCases } from "@/data/solutions";

const expertise = [
  {
    title: "Structuring & advisory",
    description:
      "From the first options paper to the issuance documentation: which instrument, which issuer, which approvals, which ledger.",
  },
  {
    title: "Software engineering",
    description: "Design, development and delivery of the platforms themselves, by a company that has built software since 2003.",
  },
  {
    title: "Operation",
    description: "Running platforms and the nodes beneath them for clients who want a service, not a data centre.",
  },
  {
    title: "Executive education",
    description: "Briefings that prepare councils, boards and finance committees to decide on a programme.",
    link: { label: "Executive Briefings", to: "/briefings" },
  },
];

const Services = () => {
  return (
    <>
      <Seo
        title="Solutions — Public Asset Tokenization, Municipal Payments & Node Infrastructure | Swisscoast AG"
        description="Swisscoast solutions for the public sector and infrastructure operators: public asset tokenization, payment solutions for municipalities and banking-grade node infrastructure in Switzerland."
        path="/services"
        keywords="public asset tokenization, municipal payment solution, Gemeinde Zahlungslösung, digitale Gutscheine Gemeinde, node infrastructure Switzerland, tokenization utilities, Tokenisierung Infrastruktur Schweiz"
      />
      <PageHero
        backdrop="interlaken"
        eyebrow="SOLUTIONS"
        title={infrastructureClaim}
        lead="Three solution areas for institutions that issue, manage or disburse public value: tokenization of public assets, payment solutions for municipalities, and the node infrastructure beneath both."
      >
        <nav aria-label="Solution areas" className="flex flex-wrap gap-2">
          {[
            ["Public asset tokenization", "#public-asset-tokenization"],
            ["Municipal payments", "#municipal-payments"],
            ["Node infrastructure", "#node-infrastructure"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="label-caps inline-flex min-h-11 items-center rounded-full border border-primary/30 px-4 py-2 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section id="public-asset-tokenization" ariaLabel="Infrastructure and public asset tokenization">
        <div className="rounded-lg bg-gradient-ocean text-snow p-6 sm:p-10 lg:p-14">
          <p className="label-caps text-sky mb-4">MAIN CATEGORY</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight max-w-3xl">
            Infrastructure &amp; Public Asset Tokenization
          </h2>
          <p className="mt-6 text-base sm:text-lg text-snow/80 leading-relaxed max-w-3xl">
            Bonds, infrastructure financing, concessions and earmarked programmes, issued as ledger-based instruments
            under Swiss law and settled in francs on the same ledger.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map((useCase) => (
              <Link
                key={useCase.id}
                to={`${SOLUTION_PATH}#${useCase.id}`}
                className="group flex flex-col rounded-lg border border-snow/20 bg-snow/5 p-5 backdrop-blur transition-colors duration-300 hover:bg-snow/10"
              >
                <span className="label-caps text-sky">{useCase.number}</span>
                <span className="mt-3 text-lg font-light leading-snug flex-1">{useCase.title}</span>
                <ArrowRight className="h-4 w-4 mt-5 text-sky transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <TextLink to={SOLUTION_PATH} onDark>
              Use cases, legal framework and settlement
            </TextLink>
          </div>
        </div>
      </Section>

      <Section id="municipal-payments" tone="sky" ariaLabel="Payment solutions for municipalities">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="MUNICIPAL PAYMENTS"
              title="Payment solutions for municipalities"
              lead="Local vouchers and purpose-bound payments that residents use with a phone and businesses accept at the counter, with one record for the municipality."
              className="mb-8"
            />
            <p className="text-muted-foreground leading-relaxed">
              In production in Muri bei Bern, where the municipality rewards volunteer work for nature with vouchers that
              are spent at local businesses.
            </p>
            <div className="mt-6">
              <TextLink to="/case-studies/muri-bei-bern">The Muri bei Bern case study</TextLink>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {municipalPayments.map((item) => (
              <SurfaceCard key={item.title}>
                <h3 className="text-lg font-medium text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </Section>

      <Section id="node-infrastructure" ariaLabel="Node infrastructure">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="NODE INFRASTRUCTURE"
              title={nodeHeadline}
              lead="Swisscoast operates nodes in a Swiss consortium ledger and delivers the solutions that run on it. The record is sealed in Switzerland and stays under one jurisdiction."
              className="mb-8"
            />
            <TextLink to="/technology#infrastructure">Infrastructure in detail</TextLink>
          </div>
          <ul className="lg:col-span-7 divide-y divide-border border-y border-border">
            {nodeInfrastructure.slice(0, 3).map((fact) => (
              <li key={fact.title} className="py-6">
                <h3 className="text-lg font-medium text-foreground mb-2">{fact.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{fact.description}</p>
                <SourceNote source={fact.source} className="mt-4" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="muted" ariaLabel="How Swisscoast works with clients">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="Platform business, with the engineering to back it"
          lead="Clients do not buy consulting hours. They license a platform, have it operated, or pay per transaction; project work gets them there."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commercialModels.map((model) => (
            <SurfaceCard key={model.title} className="flex flex-col">
              <span className="label-caps text-primary">{model.kind}</span>
              <h3 className="text-lg font-medium text-foreground mt-3 mb-3">{model.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
            </SurfaceCard>
          ))}
        </div>

        <h3 className="label-caps text-primary mt-16 mb-6">Expertise behind the platforms</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {expertise.map((item) => (
            <div key={item.title}>
              <h4 className="text-lg font-medium text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              {item.link && (
                <TextLink to={item.link.to} className="mt-2">
                  {item.link.label}
                </TextLink>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Sectors compact />
      <ConversionPaths />
    </>
  );
};

export default Services;
