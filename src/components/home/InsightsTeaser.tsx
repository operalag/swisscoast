import { Link } from "react-router-dom";
import { formatInsightDate, insights } from "@/data/insights";
import { Section, SectionHeading } from "@/components/site/Section";
import TextLink from "@/components/site/TextLink";

const InsightsTeaser = () => (
  <Section ariaLabel="Latest insights">
    <SectionHeading
      eyebrow="INSIGHTS"
      title="Whitepapers and regulatory guides"
      lead="Working papers for the people who have to sign off on a programme."
    />
    <div className="grid md:grid-cols-3 gap-6">
      {insights.slice(0, 3).map((insight) => (
        <Link
          key={insight.id}
          to={`/blog/${insight.id}`}
          className="group flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8 shadow-elegant hover:-translate-y-1 hover:border-accent transition-all duration-500"
        >
          <span className="label-caps text-primary mb-4">{insight.type}</span>
          <h3 className="text-xl font-light heading-tight group-hover:text-primary transition-colors duration-500 flex-1">
            {insight.title}
          </h3>
          <span className="mt-6 text-xs text-muted-foreground">
            {formatInsightDate(insight.date)} · {insight.readTime}
          </span>
        </Link>
      ))}
    </div>
    <div className="mt-10">
      <TextLink to="/blog">All insights</TextLink>
    </div>
  </Section>
);

export default InsightsTeaser;
