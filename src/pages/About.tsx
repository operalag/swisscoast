import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";
import { milestones } from "@/data/milestones";
import { claim, company } from "@/data/site";

const principles = [
  ["Rights first", "The instrument, the issuer and the approvals are settled before a ledger is chosen."],
  ["Evidence over assertion", "Statements on this site link to the public record behind them. Clients get the same treatment."],
  ["Built to be operated", "A platform is finished when someone can run it for ten years, not when it is launched."],
  ["Jurisdictional integrity", "Infrastructure and data stay under a jurisdiction the client has chosen and can rely on."],
];

const facts: [string, string][] = [
  ["Legal name", company.name],
  ["Legal form", company.legalForm],
  ["Founded", `${company.registeredOn}, as ${company.formerName}`],
  ["Registered seat", company.seat],
  ["Offices", `${company.street}, ${company.postalCity}, ${company.country}`],
  ["UID", company.uid],
  ["Register", company.register],
];

const About = () => {
  const unicef = milestones.find((milestone) => milestone.year === "2017")!;

  return (
    <>
      <Seo
        title="About Swisscoast AG — Swiss Stock Corporation, Software since 2003"
        description="Swisscoast AG is a privately held, for-profit Swiss stock corporation in Pfäffikon SZ, founded in 2003 as Scenic Swisscoast GmbH. Company milestones, the 2017 UNICEF smart contract and governance."
        path="/about"
        keywords="Swisscoast AG, Scenic Swisscoast GmbH, Pfäffikon SZ, Freienbach, Swiss DLT company, UNICEF smart contract 2017, Swiss technology company since 2003"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Swisscoast AG",
          url: "https://swisscoast.org/about",
          mainEntity: {
            "@type": "Corporation",
            name: company.name,
            alternateName: company.formerName,
            foundingDate: company.registeredOnIso,
            taxID: company.uid,
            url: company.url,
          },
        }}
      />
      <PageHero
        eyebrow="ABOUT"
        title={`A Swiss stock corporation, building software since ${company.foundedYear}`}
        lead={`${claim.short} It is a privately held, for-profit company, not a foundation.`}
      />

      <Section ariaLabel="Company">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="label-caps text-primary mb-4">THE COMPANY</p>
            <h2 className="text-3xl sm:text-4xl font-light heading-tight">From databases to ledgers</h2>
            <div className="mt-6 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                {company.name} was entered in the commercial register in {company.foundedYear} as {company.formerName},
                a software company for databases, reporting and online platforms. Distributed ledgers arrived as the next
                kind of database: one that several organisations share and none can quietly change.
              </p>
              <p>
                Since 2017 the company has built on public ledgers, first for an international organisation, then for
                Swiss-franc settlement and today for municipalities, infrastructure operators and issuers. In{" "}
                {company.convertedYear} it became a stock corporation with its seat in the Canton of Schwyz.
              </p>
              <p>
                Swisscoast builds, operates and licenses its platforms. It is a technology company and not a supervised
                financial institution; regulated activities are carried out by its clients and their licensed partners.
              </p>
            </div>
          </div>
          <dl className="lg:col-span-5 rounded-lg bg-card border border-border shadow-elegant divide-y divide-border self-start">
            {facts.map(([label, value]) => (
              <div key={label} className="px-6 py-4">
                <dt className="label-caps text-primary mb-1">{label}</dt>
                <dd className="leading-relaxed">{value}</dd>
              </div>
            ))}
            <div className="px-6 py-4">
              <TextLink href={company.registerUrl}>Commercial register entry</TextLink>
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="ocean" ariaLabel="UNICEF reference">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="label-caps text-sky mb-4">REFERENCE · UN AND NGO READINESS</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">A smart contract for UNICEF, in 2017</h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-snow/80 leading-relaxed">
            <p>
              In 2017 Swisscoast realised an Ethereum smart contract for a charity auction. The contract was written so
              that the proceeds went directly to UNICEF's own smart contract, with no account in between. It was
              reported at the time as the first UNICEF Ethereum smart contract.
            </p>
            <p>
              Supranational organisations work under strict rules for the acceptance and traceability of funds. Building
              for one, early, taught the company what those rules demand of software: every unit accounted for, every
              rule visible, nothing that depends on trusting the builder.
            </p>
            <p>
              The same standard applies to the work Swisscoast does today for UN bodies, NGOs and foundations: traceable
              fund flows, conditional disbursement and reporting that can be verified independently.
            </p>
            {unicef.source && <SourceNote source={unicef.source} onDark />}
          </div>
        </div>
      </Section>

      <Section id="milestones" ariaLabel="Milestones">
        <SectionHeading eyebrow="MILESTONES" title={`Since ${company.foundedYear}`} />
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

      <Section tone="sky" ariaLabel="Governance and principles">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="GOVERNANCE"
              title="How the company is run"
              lead="Swisscoast AG is represented by its board of directors. Signing authority is joint: two signatures are required to bind the company. Share capital, seat and purpose are public in the commercial register."
              className="mb-8"
            />
            <TextLink to="/investors#governance">Governance in detail</TextLink>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {principles.map(([title, text]) => (
              <SurfaceCard key={title}>
                <h3 className="text-lg font-medium text-foreground mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </Section>

      <ConversionPaths />
    </>
  );
};

export default About;
