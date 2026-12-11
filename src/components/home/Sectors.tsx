import { sectors } from "@/data/site";
import { Section, SectionHeading } from "@/components/site/Section";

interface SectorsProps {
  /** Compact variant for inner pages. */
  compact?: boolean;
}

const Sectors = ({ compact = false }: SectorsProps) => (
  <Section id="sectors" tone="sky" ariaLabel="Who Swisscoast serves">
    <SectionHeading
      eyebrow="WHO WE SERVE"
      title="Four sectors, one infrastructure"
      lead={
        compact
          ? undefined
          : "Institutions that issue, manage or disburse public value, and the investors and intermediaries who finance them."
      }
    />
    <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
      {sectors.map((sector) => (
        <article
          key={sector.number}
          className="group rounded-lg bg-card border border-border p-6 sm:p-10 shadow-elegant hover:-translate-y-1 hover:border-accent transition-all duration-500"
        >
          <span className="label-caps text-primary">{sector.number}</span>
          <h3 className="text-xl sm:text-2xl font-light mt-3 mb-3 sm:mb-4 heading-tight group-hover:text-primary transition-colors duration-500">
            {sector.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{sector.description}</p>
          <ul className="mt-5 pt-5 border-t border-border space-y-2 text-sm text-muted-foreground">
            {sector.examples.map((example) => (
              <li key={example} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {example}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </Section>
);

export default Sectors;
