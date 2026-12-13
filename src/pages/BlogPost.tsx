import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Printer } from "lucide-react";
import Seo from "@/components/Seo";
import ConversionPaths from "@/components/site/ConversionPaths";
import Markdown, { extractHeadings } from "@/components/site/Markdown";
import { findInsight, formatInsightDate, insights } from "@/data/insights";
import { insightPdfPath } from "@/data/insightPdfs";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const insight = findInsight(id);

  // Addresses of retired articles lead back to the hub.
  if (!insight) return <Navigate to="/blog" replace />;

  const headings = extractHeadings(insight.body);
  const related = [
    ...insights.filter((item) => item.id !== insight.id && item.category === insight.category),
    ...insights.filter((item) => item.id !== insight.id && item.category !== insight.category),
  ].slice(0, 2);
  const url = `https://swisscoast.org/blog/${insight.id}`;

  return (
    <>
      <Seo
        title={insight.seoTitle}
        description={insight.excerpt}
        path={`/blog/${insight.id}`}
        type="article"
        breadcrumbs={[
          { name: "Insights", path: "/blog" },
          { name: insight.title, path: `/blog/${insight.id}` },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: insight.title,
          description: insight.excerpt,
          datePublished: insight.date,
          dateModified: insight.date,
          articleSection: insight.category,
          audience: { "@type": "Audience", audienceType: insight.audience },
          inLanguage: "en",
          isAccessibleForFree: true,
          mainEntityOfPage: { "@id": `${url}#webpage` },
          author: { "@id": "https://swisscoast.org/#organization" },
          publisher: { "@id": "https://swisscoast.org/#organization" },
          citation: insight.sources.map((source) => source.url),
        }}
      />

      <article>
        <header className="bg-gradient-sky pt-28 sm:pt-36 pb-12 sm:pb-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 label-caps text-muted-foreground hover:text-foreground transition-colors mb-8 print:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All insights
              </Link>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
                <span className="label-caps rounded-full bg-primary px-3 py-1 text-primary-foreground">{insight.type}</span>
                <span className="label-caps text-muted-foreground">{insight.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-light heading-tight">{insight.title}</h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">{insight.excerpt}</p>
              <dl className="mt-8 grid sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <dt className="label-caps text-primary mb-1">Published</dt>
                  <dd>
                    <time dateTime={insight.date}>{formatInsightDate(insight.date)}</time> · {insight.readTime}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="label-caps text-primary mb-1">Written for</dt>
                  <dd>{insight.audience}</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
            <aside className="lg:col-span-4 lg:order-2 print:hidden">
              <div className="lg:sticky lg:top-24 space-y-8">
                <nav aria-label="Contents" className="rounded-lg border border-border bg-card p-6">
                  <p className="label-caps text-primary mb-4">Contents</p>
                  <ol className="space-y-2.5 text-sm">
                    {headings.map((heading) => (
                      <li key={heading.id}>
                        <a href={`#${heading.id}`} className="flex min-h-11 items-center py-2 text-muted-foreground hover:text-primary transition-colors leading-snug">
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                {insight.pdf && (
                  <a
                    href={insightPdfPath(insight)}
                    download={`swisscoast-${insight.id}.pdf`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 label-caps text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" /> Download branded PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-11 items-center gap-2 px-2 label-caps text-primary hover:text-foreground transition-colors"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print or save as PDF
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:order-1 min-w-0">
              <section aria-label="Key takeaways" className="rounded-lg bg-gradient-ocean text-snow p-6 sm:p-8">
                <p className="label-caps text-sky mb-4">Key takeaways</p>
                <ul className="space-y-3">
                  {insight.keyTakeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-10 text-base sm:text-lg">
                <Markdown>{insight.body}</Markdown>
              </div>

              <section aria-label="Sources" className="mt-14 pt-8 border-t border-border">
                <h2 className="label-caps text-primary mb-5">Sources</h2>
                <ol className="space-y-3 text-sm">
                  {insight.sources.map((source, index) => (
                    <li key={source.url} className="flex gap-3">
                      <span className="text-muted-foreground tabular-nums w-5 shrink-0">{index + 1}</span>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1 text-muted-foreground hover:text-primary transition-colors break-words"
                      >
                        <span>{source.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-muted py-14 sm:py-20 print:hidden" aria-label="Related papers">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="label-caps text-primary mb-8">Continue reading</h2>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.id}`}
                  className="group flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8 shadow-elegant hover:border-accent transition-colors duration-500"
                >
                  <span className="label-caps text-muted-foreground mb-3">
                    {item.type} · {item.category}
                  </span>
                  <span className="text-xl font-light heading-tight group-hover:text-primary transition-colors duration-500 flex-1">
                    {item.title}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-2 label-caps text-primary">
                    {item.readTime}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="print:hidden">
        <ConversionPaths />
      </div>
    </>
  );
};

export default BlogPost;
