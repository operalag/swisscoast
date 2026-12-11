import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PATH, useCases } from "@/data/solutions";
import { Section, SectionHeading } from "@/components/site/Section";
import TextLink from "@/components/site/TextLink";

const SolutionsTeaser = () => (
  <Section ariaLabel="Infrastructure and public asset tokenization">
    <SectionHeading
      eyebrow="SOLUTIONS"
      title="Infrastructure & public asset tokenization"
      lead="Four instruments that public bodies and infrastructure operators already issue on paper, rebuilt as ledger-based instruments under Swiss law."
    />
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {useCases.map((useCase) => (
        <Link
          key={useCase.id}
          to={`${SOLUTION_PATH}#${useCase.id}`}
          className="group flex flex-col rounded-lg border border-border bg-card p-6 shadow-elegant hover:-translate-y-1 hover:border-accent transition-all duration-500"
        >
          <span className="label-caps text-primary">{useCase.number}</span>
          <h3 className="text-xl font-light heading-tight mt-3 mb-3 group-hover:text-primary transition-colors duration-500">
            {useCase.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">{useCase.summary}</p>
          <ArrowRight
            className="h-4 w-4 mt-6 text-primary transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      ))}
    </div>
    <div className="mt-10">
      <TextLink to={SOLUTION_PATH}>The full solution category</TextLink>
    </div>
  </Section>
);

export default SolutionsTeaser;
