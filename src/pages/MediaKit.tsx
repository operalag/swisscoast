import { Download } from "lucide-react";
import Seo from "@/components/Seo";
import { PageHero, Section } from "@/components/site/Section";
import TextLink from "@/components/site/TextLink";
import { claim, company } from "@/data/site";
import { boilerplate, mediaKitFacts, PRESS_PDF_PATH, usageGuidelines } from "@/data/mediaKit";

const downloads = [
  { name: "Logo", file: "/media-kit/swisscoast-logo.jpeg", alt: "Swisscoast AG logo", contain: true },
  {
    name: "Key visual",
    file: "/media-kit/hero-swisscoast.jpg",
    alt: "Snow-covered Swiss Alps reflected in a deep blue mountain lake",
    contain: false,
  },
];

const MediaKit = () => {
  return (
    <>
      <Seo
        title="Media Kit — Logo, Key Visual, Company Facts and Press PDF | Swisscoast AG"
        description="Media kit of Swisscoast AG: logo, key visual, company facts, boilerplate and a press PDF. Institutional DLT infrastructure, engineered in Switzerland since 2003."
        path="/media-kit"
        keywords="Swisscoast media kit, Swisscoast logo, press kit, Medienmappe Swisscoast AG"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Swisscoast AG Media Kit",
          url: "https://swisscoast.org/media-kit",
          description: "Logo, key visual, company facts and a press PDF for Swisscoast AG.",
        }}
      />
      <PageHero
        backdrop="matterhorn"
        eyebrow="PRESS & MEDIA"
        title="Media kit"
        lead="Logo, key visual, company facts and boilerplate for editorial use, together with a two-page press PDF."
      >
        <a
          href={PRESS_PDF_PATH}
          download
          className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-colors duration-300 hover:bg-primary/90"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Download the press PDF
        </a>
      </PageHero>

      <Section ariaLabel="Boilerplate and facts">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="label-caps text-primary mb-4">Claim</h2>
            <p className="text-2xl sm:text-3xl font-light heading-tight">
              {claim.headline} — {claim.tagline}
            </p>
            <h2 className="label-caps text-primary mt-12 mb-4">Boilerplate</h2>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">{boilerplate}</p>
          </div>
          <dl className="lg:col-span-5 rounded-lg bg-card border border-border shadow-elegant divide-y divide-border self-start">
            {mediaKitFacts.map(([label, value]) => (
              <div key={label} className="px-6 py-4">
                <dt className="label-caps text-primary mb-1">{label}</dt>
                <dd className="leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="sky" ariaLabel="Downloads">
        <h2 className="label-caps text-primary mb-8">Images</h2>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-10">
          {downloads.map((asset) => (
            <figure key={asset.name} className="rounded-lg bg-card border border-border shadow-elegant overflow-hidden">
              <div className="aspect-[3/2] bg-secondary flex items-center justify-center">
                <img
                  src={asset.file}
                  alt={asset.alt}
                  loading="lazy"
                  className={asset.contain ? "h-32 w-32 sm:h-40 sm:w-40 object-contain" : "h-full w-full object-cover"}
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-6 py-4">
                <span className="font-medium">{asset.name}</span>
                <a
                  href={asset.file}
                  download
                  className="inline-flex min-h-11 items-center gap-2 px-2 label-caps text-primary hover:text-foreground transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section ariaLabel="Usage guidelines">
        <div className="max-w-3xl">
          <h2 className="label-caps text-primary mb-6">Usage guidelines</h2>
          <ul className="space-y-3 text-muted-foreground leading-relaxed">
            {usageGuidelines.map((rule) => (
              <li key={rule} className="flex gap-3">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {rule}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted-foreground leading-relaxed">
            For other formats or an editorial enquiry, write to{" "}
            <a href={`mailto:${company.email}`} className="text-primary underline underline-offset-4">
              {company.email}
            </a>
            .
          </p>
          <div className="mt-6">
            <TextLink to="/contact">Contact</TextLink>
          </div>
        </div>
      </Section>
    </>
  );
};

export default MediaKit;
