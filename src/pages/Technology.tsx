import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import StackDiagram from "@/components/site/StackDiagram";
import TextLink from "@/components/site/TextLink";
import {
  infrastructureSolutions,
  nodeHeadline,
  nodeInfrastructure,
  strategicPriority,
  swissDltSources,
} from "@/data/infrastructure";
import { hederaLimits, hederaReasons, securityPrinciples, stackStages } from "@/data/technology";

const anchors = [
  ["Tokenization stack", "#stack"],
  ["Why Hedera", "#hedera"],
  ["Node infrastructure", "#infrastructure"],
  ["Security & data protection", "#security"],
  ["What comes next", "#roadmap"],
];

const Technology = () => {
  return (
    <>
      <Seo
        title="Technology & Trust — Tokenization Stack, Hedera, Node Infrastructure | Swisscoast AG"
        description="The end-to-end tokenization stack for institutional issuers, why Swisscoast builds on Hedera Hashgraph, banking-grade node infrastructure in Switzerland, and security and data protection."
        path="/technology"
        keywords="tokenization stack, Hedera Hashgraph enterprise, deterministic finality, fixed fees, aBFT, node infrastructure Switzerland, SwissDLT, nDSG, data protection, Swiss e-ID, quantum-resistant encryption, sovereign infrastructure"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Tokenization stack for institutional issuers",
          description: "End-to-end process from asset origination to redemption settlement.",
          step: stackStages.map((stage) => ({
            "@type": "HowToStep",
            position: Number(stage.step),
            name: stage.title,
            text: stage.summary,
          })),
        }}
      />
      <PageHero
        eyebrow="TECHNOLOGY & TRUST"
        title="How the infrastructure works, and why it can be relied on"
        lead="The process from asset to redemption, the ledger it runs on, the nodes Swisscoast operates, and how security and data protection are handled."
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

      <Section id="stack" ariaLabel="Tokenization stack">
        <SectionHeading
          eyebrow="TOKENIZATION STACK"
          title="The end-to-end process for institutional issuers"
          lead="Four stages take an asset from structuring to redemption. Select a stage to see what happens, what the ledger records, which control applies and who is involved."
        />
        <StackDiagram />
      </Section>

      <Section id="hedera" tone="sky" ariaLabel="Why Hedera">
        <SectionHeading
          eyebrow="THE LEDGER"
          title="Why Swisscoast builds on Hedera"
          lead="Public bodies cannot budget for a fee auction or wait for a payment to become probably final. Hedera was chosen because it removes both problems."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hederaReasons.map((reason) => (
            <SurfaceCard key={reason.title} className="flex flex-col">
              <p className="label-caps text-primary mb-3">{reason.title}</p>
              <h3 className="text-xl sm:text-2xl font-light heading-tight mb-4">{reason.claim}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{reason.detail}</p>
              <SourceNote source={reason.source} className="mt-5" />
            </SurfaceCard>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-border bg-card p-6 sm:p-8">
          <h3 className="label-caps text-primary mb-4">What an institutional buyer should weigh</h3>
          <ul className="grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
            {hederaLimits.map((limit) => (
              <li key={limit} className="leading-relaxed border-l-2 border-accent pl-4">
                {limit}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <TextLink to="/blog/choosing-a-ledger-for-public-infrastructure">
            Briefing note: choosing a ledger for public infrastructure
          </TextLink>
        </div>
      </Section>

      <Section id="infrastructure" tone="ocean" ariaLabel="Node infrastructure">
        <div className="max-w-3xl mb-10 sm:mb-16">
          <p className="label-caps text-sky mb-4">NODE INFRASTRUCTURE</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">{nodeHeadline}</h2>
          <p className="mt-6 text-base sm:text-lg text-snow/80 leading-relaxed">
            Alongside its work on Hedera, Swisscoast operates nodes of a banking-grade infrastructure: SwissDLT, a Swiss
            consortium ledger whose record is sealed in Switzerland, and delivers the solutions that run on it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {nodeInfrastructure.map((fact) => (
            <div key={fact.title} className="flex flex-col rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur">
              <h3 className="text-xl font-light mb-3">{fact.title}</h3>
              <p className="text-snow/80 leading-relaxed flex-1">{fact.description}</p>
              <SourceNote source={fact.source} onDark className="mt-5" />
            </div>
          ))}
        </div>

        <h3 className="label-caps text-sky mt-16 mb-6">Solutions on the infrastructure</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {infrastructureSolutions.map((solution) => (
            <div key={solution.title}>
              <h4 className="text-lg font-light mb-2">{solution.title}</h4>
              <p className="text-sm text-snow/75 leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-2">
          <TextLink href={swissDltSources.home.url} onDark>
            swissdlt.tech
          </TextLink>
          <TextLink href={swissDltSources.enterprise.url} onDark>
            The consortium's enterprise offer
          </TextLink>
        </div>
      </Section>

      <Section id="security" ariaLabel="Security and data protection">
        <SectionHeading
          eyebrow="SECURITY & DATA PROTECTION"
          title="What public clients ask first"
          lead="Who can change the record, where the data is, and what happens to personal information on a ledger that cannot forget."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityPrinciples.map((principle) => (
            <SurfaceCard key={principle.title} className="flex flex-col">
              <h3 className="text-xl font-light heading-tight mb-4">{principle.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{principle.description}</p>
              {principle.evidence && (
                <div className="mt-5 pt-5 border-t border-border">
                  <p className="text-sm leading-relaxed mb-2">{principle.evidence.text}</p>
                  <SourceNote source={principle.evidence.source} />
                </div>
              )}
            </SurfaceCard>
          ))}
        </div>
      </Section>

      <Section id="roadmap" tone="muted" ariaLabel="Strategic priority">
        <SectionHeading eyebrow="WHAT COMES NEXT" title={strategicPriority.title} lead={strategicPriority.description} />
        <div className="grid md:grid-cols-3 gap-6">
          {strategicPriority.pillars.map((pillar, index) => (
            <SurfaceCard key={pillar.title}>
              <span className="label-caps text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-light heading-tight mt-3 mb-4">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
            </SurfaceCard>
          ))}
        </div>
        <div className="mt-8">
          <TextLink to="/investors#roadmap">Strategic roadmap for investors</TextLink>
        </div>
      </Section>

      <ConversionPaths />
    </>
  );
};

export default Technology;
