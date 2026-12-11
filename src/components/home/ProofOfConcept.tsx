import { muri, muriPhoto, muriPhotoAsset, muriKeyFacts, muriSources, scalingLadder } from "@/data/muri";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";

/** Central proof of concept, placed directly under the hero. */
const ProofOfConcept = () => (
  <section id="proof" className="bg-background py-16 sm:py-24 lg:py-28 scroll-mt-16" aria-label="Proof of concept: Muri bei Bern">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="label-caps text-primary mb-4">PROOF OF CONCEPT · GOVTECH</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">
              {muri.name}
              <span className="block text-muted-foreground mt-3 text-2xl sm:text-3xl">{muri.headline}</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">{muri.summary}</p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
              <TextLink to={muri.path}>Read the case study</TextLink>
              <TextLink href={muriSources.programme.url}>Open the live programme</TextLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure>
              <div className="overflow-hidden rounded-lg shadow-architectural">
                <img
                  src={muriPhotoAsset.url}
                  alt={muriPhoto.alt}
                  width={muriPhoto.width}
                  height={muriPhoto.height}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-muted-foreground">
                {muriPhoto.credit} ·{" "}
                <a href={muriPhoto.license.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{muriPhoto.license.label}</a>{" "}
                · <a href={muriPhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Wikimedia Commons</a>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {muriKeyFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-elegant">
              <dt className="label-caps text-accent-foreground/70 dark:text-accent mb-3">{fact.label}</dt>
              <dd className="flex flex-col flex-1">
                <span className="text-xl font-light heading-tight text-foreground">{fact.value}</span>
                <span className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{fact.detail}</span>
                <SourceNote source={fact.source} className="mt-4" />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 sm:mt-20 rounded-lg bg-ocean text-snow p-6 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="label-caps text-sky mb-4">FROM A VOUCHER TO A PUBLIC ASSET</p>
            <h3 className="text-2xl sm:text-3xl font-light heading-tight">
              How this architecture scales to larger public assets
            </h3>
            <p className="mt-4 text-snow/80 leading-relaxed">
              A voucher, a subsidy and a bond are the same thing to a ledger: a right, a holder and a rule. What changes
              from step to step is the legal wrapper and the level of identification, not the platform.
            </p>
          </div>
          <ol className="mt-10 grid md:grid-cols-3 gap-6">
            {scalingLadder.map((step, index) => (
              <li key={step.title} className="relative rounded-lg border border-snow/20 bg-snow/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between mb-4">
                  <span className="label-caps text-sky">Step {index + 1}</span>
                  <span className="label-caps rounded-full border border-snow/30 px-3 py-1 text-snow/80">{step.stage}</span>
                </div>
                <h4 className="text-xl font-light mb-3">{step.title}</h4>
                <p className="text-sm text-snow/80 leading-relaxed">{step.description}</p>
                <p className="mt-4 pt-4 border-t border-snow/15 text-xs text-snow/60 leading-relaxed">
                  <span className="text-snow/80">Adds: </span>
                  {step.adds}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink to="/solutions/public-asset-tokenization" onDark>
              Infrastructure &amp; public asset tokenization
            </TextLink>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProofOfConcept;
