import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section } from "@/components/site/Section";
import { formatInsightDate, insightCategories, insights, type Insight, type InsightCategory } from "@/data/insights";
import { cn } from "@/lib/utils";

type Filter = "ALL" | InsightCategory;

const typeLabel = (insight: Insight) => insight.type.charAt(0) + insight.type.slice(1).toLowerCase();

const PaperCard = ({ insight, featured = false }: { insight: Insight; featured?: boolean }) => (
  <article
    className={cn(
      "group relative flex flex-col rounded-lg border border-border bg-card shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:border-accent focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ring",
      featured ? "p-6 sm:p-10 lg:p-12" : "p-6 sm:p-8",
    )}
  >
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
      <span className="label-caps rounded-full bg-primary px-3 py-1 text-primary-foreground">{insight.type}</span>
      <span className="label-caps text-muted-foreground">{insight.category}</span>
    </div>
    <h2
      className={cn(
        "font-light heading-tight group-hover:text-primary transition-colors duration-500",
        featured ? "text-2xl sm:text-4xl max-w-4xl" : "text-xl sm:text-2xl",
      )}
    >
      <Link to={`/blog/${insight.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
        {insight.title}
      </Link>
    </h2>
    <p className={cn("mt-4 text-muted-foreground leading-relaxed flex-1", featured && "sm:text-lg max-w-3xl")}>
      {insight.excerpt}
    </p>
    <p className="mt-5 text-sm text-muted-foreground">
      <span className="text-foreground">For: </span>
      {insight.audience}
    </p>
    <div className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-4 text-xs text-muted-foreground">
      <span>
        {formatInsightDate(insight.date)} · {insight.readTime}
      </span>
      <span className="inline-flex items-center gap-2 label-caps text-primary">
        Read {typeLabel(insight).toLowerCase()}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </div>
  </article>
);

const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedFilter = searchParams.get("topic");
  const filter: Filter = insightCategories.includes(requestedFilter as InsightCategory)
    ? (requestedFilter as InsightCategory)
    : "ALL";
  const filters: Filter[] = ["ALL", ...insightCategories];
  const visible = filter === "ALL" ? insights : insights.filter((insight) => insight.category === filter);
  const featured = filter === "ALL" ? visible[0] : undefined;
  const rest = featured ? visible.slice(1) : visible;

  const setFilter = (next: Filter) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);
      if (next === "ALL") params.delete("topic");
      else params.set("topic", next);
      return params;
    });
  };

  return (
    <>
      <Seo
        title="Insights — Whitepapers and Regulatory Guides on Public-Sector Tokenization | Swisscoast AG"
        description="Blueprints, regulatory guides and briefing notes for municipalities, utilities, issuers and investors: the Swiss DLT Act, ledger-based securities, Swiss-franc settlement, earmarked vouchers and green infrastructure."
        path="/blog"
        keywords="tokenization whitepaper Switzerland, DLT Act guide, Registerwertrechte, municipal bond tokenization, digitale Lokalwährung Gemeinde, zweckgebundene Gutscheine, CHF on-chain settlement, green bond tokenization"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Swisscoast Insights",
          url: "https://swisscoast.org/blog",
          hasPart: insights.map((insight) => ({
            "@type": "Article",
            headline: insight.title,
            datePublished: insight.date,
            url: `https://swisscoast.org/blog/${insight.id}`,
          })),
        }}
      />
      <PageHero
        backdrop="zurich"
        eyebrow="INSIGHTS"
        title="Whitepapers and regulatory guides for public-sector tokenization"
        lead="Working papers for finance directors, utility executives, issuers and investors. Each one cites its sources and says what it does not cover."
      />

      <Section>
        <div className="flex flex-wrap gap-2 mb-10 sm:mb-14" role="group" aria-label="Filter papers by topic">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={cn(
                "label-caps inline-flex min-h-11 items-center rounded-full border px-4 py-2 transition-colors duration-300",
                filter === item
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-foreground",
              )}
            >
              {item === "ALL" ? "All topics" : item}
            </button>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {visible.length} {visible.length === 1 ? "paper" : "papers"} shown{filter === "ALL" ? "" : ` for ${filter.toLowerCase()}`}.
        </p>

        {featured && <PaperCard insight={featured} featured />}

        {rest.length > 0 && (
          <div className={cn("grid md:grid-cols-2 gap-6 sm:gap-8", featured && "mt-8")}>
            {rest.map((insight) => (
              <PaperCard key={insight.id} insight={insight} />
            ))}
          </div>
        )}

        <p className="mt-12 text-sm text-muted-foreground max-w-3xl">
          All papers are general information and not legal, tax or investment advice. Laws and market data are cited as of
          the publication date of each paper.
        </p>
      </Section>

      <ConversionPaths
        title="Discuss a paper with us"
        lead="If a blueprint matches a project on your desk, or you would like to work with us, choose your path."
      />
    </>
  );
};

export default Blog;
