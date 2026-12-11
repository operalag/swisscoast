import { Scale, ShieldCheck, Zap } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/Section";
import TextLink from "@/components/site/TextLink";

const pillars = [
  {
    icon: Scale,
    title: "Swiss legal framework",
    description:
      "The Swiss DLT Act lets claims and participations be issued as ledger-based securities and defines how assets in custody are treated if a custodian fails.",
    link: { label: "Swiss DLT Act compliance", to: "/solutions/public-asset-tokenization#legal-framework" },
  },
  {
    icon: Zap,
    title: "Enterprise ledger",
    description:
      "Hedera settles with finality in seconds at fees fixed in US dollars, governed by a council of named organisations. A programme can be budgeted in francs years ahead.",
    link: { label: "Why Hedera", to: "/technology#hedera" },
  },
  {
    icon: ShieldCheck,
    title: "Security and data protection",
    description:
      "Native ledger assets before custom code, no personal data on the ledger, and data location agreed with each client under Swiss and European data protection law.",
    link: { label: "Security and data protection", to: "/technology#security" },
  },
];

const TrustTeaser = () => (
  <Section tone="sky" ariaLabel="Technology and institutional trust">
    <SectionHeading
      eyebrow="TECHNOLOGY & TRUST"
      title="Built for the questions a finance committee asks"
      lead="Is it legally sound, what will it cost in five years, and who can change the record?"
    />
    <div className="grid md:grid-cols-3 gap-6">
      {pillars.map(({ icon: Icon, title, description, link }) => (
        <article key={title} className="flex flex-col rounded-lg bg-card border border-border p-6 sm:p-8 shadow-elegant">
          <Icon className="h-7 w-7 text-primary mb-6" strokeWidth={1.25} aria-hidden="true" />
          <h3 className="text-xl sm:text-2xl font-light heading-tight mb-4">{title}</h3>
          <p className="text-muted-foreground leading-relaxed flex-1">{description}</p>
          <TextLink to={link.to} className="mt-6">
            {link.label}
          </TextLink>
        </article>
      ))}
    </div>
    <div className="mt-10">
      <TextLink to="/technology">See the tokenization stack, stage by stage</TextLink>
    </div>
  </Section>
);

export default TrustTeaser;
