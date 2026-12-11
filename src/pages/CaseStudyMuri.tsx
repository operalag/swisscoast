import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading, SurfaceCard } from "@/components/site/Section";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";
import { muri, muriPhoto, muriPhotoAsset, muriKeyFacts, muriSources, scalingLadder } from "@/data/muri";

const roles = [
  {
    title: "Volunteers",
    points: [
      "Register with an e-mail address; a wallet is created in the background",
      "Sign up for a conservation activity on the platform",
      "Receive BIDI from the organiser after the activity",
      "Pay at participating businesses by scanning a QR code",
    ],
  },
  {
    title: "Organisers",
    points: [
      "Create conservation activities and manage registrations",
      "Report on the work that was done",
      "Send vouchers to the people who took part",
    ],
  },
  {
    title: "Local businesses",
    points: [
      "Register online, free of charge",
      "Receive a wallet automatically and a QR code for the counter",
      "Define their own offers for voucher holders",
      "See balance and incoming payments in real time",
    ],
  },
  {
    title: "Programme administration",
    points: [
      "Reviews and approves activities created by organisers",
      "Assigns the roles of organiser and business",
      "Follows every voucher movement in an analytics view",
      "Anchors reports on the ledger so they cannot be altered",
    ],
  },
];

const partners = [
  ["Gemeinde Muri bei Bern", "Project owner. BIDI is a project of the municipality."],
  ["Swisscoast AG", "Operator of the platform and responsible for its data processing."],
  ["Apps with Love AG", "Collaboration partner named by the programme."],
  ["Verein BIDI-Organisation", "Association behind the BIDI voucher system, founded in 2021."],
  ["Natur- und Vogelschutzverein MuGüRü", "Local nature association that runs the first activities."],
  ["The Hashgraph Group", "Supported the project through its Enterprise Accelerator Programme, according to press reports."],
];

const CaseStudyMuri = () => {
  return (
    <>
      <Seo
        title="Case Study: Muri bei Bern (BIDI) — Municipal Vouchers on a Public Ledger | Swisscoast AG"
        description="How the municipality of Muri bei Bern rewards nature-conservation work with BIDI vouchers on Hedera: live since May 2026, 1 BIDI = 1 CHF, accepted by local businesses. Platform operated by Swisscoast AG."
        path={muri.path}
        keywords="Muri bei Bern BIDI, Biodiversitäts-Gutscheine, GovTech case study Switzerland, municipal voucher blockchain, Gemeinde Gutschein Hedera, digitale Lokalwährung Gemeinde, public sector blockchain Switzerland"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Muri bei Bern (BIDI): a municipal voucher programme running on a public ledger",
          about: [
            { "@type": "GovernmentOrganization", name: "Gemeinde Muri bei Bern" },
            { "@type": "Thing", name: "BIDI Biodiversitäts-Gutscheine" },
          ],
          author: { "@type": "Organization", name: "Swisscoast AG", url: "https://swisscoast.org" },
          publisher: { "@type": "Organization", name: "Swisscoast AG", url: "https://swisscoast.org" },
          mainEntityOfPage: `https://swisscoast.org${muri.path}`,
          isBasedOn: muriSources.programme.url,
        }}
      />
      <PageHero
        backdrop="bern"
        eyebrow="CASE STUDY · GOVTECH"
        title="Muri bei Bern: biodiversity vouchers on a public ledger"
        lead="The municipality of Muri bei Bern thanks residents who work for nature with BIDI vouchers that are spent at local businesses. Swisscoast AG operates the platform that issues, transfers and records them."
      >
        <div className="flex flex-wrap gap-x-10 gap-y-2">
          <TextLink href={muriSources.programme.url}>Open the live programme</TextLink>
          <TextLink href={muriSources.ledger.url}>Verify the voucher on the public ledger</TextLink>
        </div>
      </PageHero>

      <Section ariaLabel="Key facts">
        <figure>
          <div className="overflow-hidden rounded-lg shadow-architectural">
            <img
              src={muriPhotoAsset.url}
              alt={muriPhoto.alt}
              width={muriPhoto.width}
              height={muriPhoto.height}
              className="w-full aspect-[21/9] object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            {muriPhoto.credit} ·{" "}
            <a href={muriPhoto.license.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{muriPhoto.license.label}</a>{" "}
            · <a href={muriPhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Wikimedia Commons</a>
          </figcaption>
        </figure>
        <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {muriKeyFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-elegant">
              <dt className="label-caps text-primary mb-3">{fact.label}</dt>
              <dd className="flex flex-col flex-1">
                <span className="text-xl font-light heading-tight">{fact.value}</span>
                <span className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{fact.detail}</span>
                <SourceNote source={fact.source} className="mt-4" />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="sky" ariaLabel="Starting point and solution">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="label-caps text-primary mb-4">STARTING POINT</p>
            <h2 className="text-3xl sm:text-4xl font-light heading-tight">
              Recognition that volunteers can use and the municipality can account for
            </h2>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Conservation work in and around Muri is carried by volunteers: hedge maintenance, removal of invasive
                neophytes, restoration of riverbanks and wetlands. The region had thanked them with a paper voucher that
                could be spent at a small number of shops.
              </p>
              <p>
                Paper worked, but it could not show where vouchers circulated, how many were outstanding or what work
                stood behind each one. The pilot with the municipality runs the whole cycle under real conditions: from
                the creation of vouchers during conservation work to their use as payment in local shops and their
                exchange into francs.
              </p>
            </div>
            <SourceNote source={muriSources.association} className="mt-5" />
          </div>
          <div>
            <p className="label-caps text-primary mb-4">SOLUTION</p>
            <h2 className="text-3xl sm:text-4xl font-light heading-tight">A voucher that only exists when the work has been done</h2>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                BIDI are issued as a recognition for completed, approved conservation activities. According to the local
                nature association, an hour of work is recognised with ten BIDI, and one BIDI corresponds to one franc.
              </p>
              <p>
                Residents hold the vouchers in a wallet on their phone and pay with them at participating businesses.
                At launch, the project partners described the programme as Switzerland's first live municipal blockchain
                initiative.
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <SourceNote source={muriSources.natureAssociation} />
              <SourceNote source={muriSources.press} />
            </div>
          </div>
        </div>
      </Section>

      <Section ariaLabel="How the platform works">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="One platform, four workspaces"
          lead="Everyone involved uses the same record but sees only what belongs to their role. Nobody needs to know what a ledger is."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => (
            <SurfaceCard key={role.title}>
              <span className="label-caps text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-light heading-tight mt-3 mb-4">{role.title}</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <SourceNote source={muriSources.merchants} />
          <SourceNote source={{ label: "BIDI FAQ by role", url: "https://muri.swisscoast.org/faq" }} />
        </div>
      </Section>

      <Section tone="ocean" ariaLabel="Ledger, legal framing and data protection">
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur flex flex-col">
            <p className="label-caps text-sky mb-4">ON THE LEDGER</p>
            <h3 className="text-2xl font-light heading-tight mb-4">A native token nobody can alter</h3>
            <p className="text-snow/80 leading-relaxed flex-1">
              BIDI is a native token on Hedera with a fixed supply. It has no administrative, supply, freeze or wipe key,
              so its configuration cannot be changed by anyone, including Swisscoast. Every movement can be checked on a
              public explorer.
            </p>
            <SourceNote source={muriSources.ledger} onDark className="mt-5" />
          </div>
          <div className="rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur flex flex-col">
            <p className="label-caps text-sky mb-4">LEGAL FRAMING</p>
            <h3 className="text-2xl font-light heading-tight mb-4">A coupon, and said so plainly</h3>
            <p className="text-snow/80 leading-relaxed flex-1">
              The platform terms classify BIDI as a coupon: not legal tender, not a cryptocurrency and not a security.
              Acceptance by businesses is voluntary and holders have no legal claim to a cash payout. The funding is a
              matter for the programme's sponsors: according to the BIDI association, the municipality backs the vouchers
              issued in the pilot in francs.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <SourceNote source={muriSources.terms} onDark />
              <SourceNote source={muriSources.association} onDark />
            </div>
          </div>
          <div className="rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur flex flex-col">
            <p className="label-caps text-sky mb-4">DATA PROTECTION</p>
            <h3 className="text-2xl font-light heading-tight mb-4">No personal data on the ledger</h3>
            <p className="text-snow/80 leading-relaxed flex-1">
              The ledger holds wallet addresses and fingerprints only. Names and e-mail addresses stay in conventional
              systems under the Swiss Data Protection Act and, where applicable, the GDPR. The platform uses no tracking
              cookies and no third-party analytics.
            </p>
            <SourceNote source={muriSources.privacy} onDark className="mt-5" />
          </div>
        </div>
      </Section>

      <Section ariaLabel="Partners">
        <SectionHeading eyebrow="WHO IS INVOLVED" title="A municipal project with clear roles" />
        <dl className="grid md:grid-cols-2 gap-x-12 border-t border-border">
          {partners.map(([name, role]) => (
            <div key={name} className="border-b border-border py-5">
              <dt className="text-lg font-medium text-foreground">{name}</dt>
              <dd className="mt-1 text-muted-foreground leading-relaxed">{role}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <SourceNote source={muriSources.programme} />
          <SourceNote source={muriSources.association} />
          <SourceNote source={muriSources.press} />
        </div>
      </Section>

      <Section tone="sky" ariaLabel="How the architecture scales">
        <SectionHeading
          eyebrow="FROM A VOUCHER TO A PUBLIC ASSET"
          title="How this architecture scales to larger public assets"
          lead="A voucher, a subsidy and a bond are the same thing to a ledger: a right, a holder and a rule. What changes from step to step is the legal wrapper and the level of identification, not the platform."
        />
        <ol className="grid md:grid-cols-3 gap-6">
          {scalingLadder.map((step, index) => (
            <li key={step.title} className="rounded-lg bg-card border border-border p-6 sm:p-8 shadow-elegant">
              <div className="flex items-center justify-between mb-4">
                <span className="label-caps text-primary">Step {index + 1}</span>
                <span className="label-caps rounded-full border border-border px-3 py-1 text-muted-foreground">{step.stage}</span>
              </div>
              <h3 className="text-xl font-light heading-tight mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              <p className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground leading-relaxed">
                <span className="text-foreground">Adds: </span>
                {step.adds}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-2">
          <TextLink to="/solutions/public-asset-tokenization">Infrastructure &amp; public asset tokenization</TextLink>
          <TextLink to="/blog/digital-local-currencies-earmarked-vouchers-public-sector">
            Blueprint: digital local currencies and earmarked vouchers
          </TextLink>
        </div>
      </Section>

      <ConversionPaths
        only="public-sector"
        title="Planning something similar in your municipality?"
        lead="Tell us what you want to reward, subsidise or finance, and we will show you how the Muri model would apply."
      />
    </>
  );
};

export default CaseStudyMuri;
