// Branded insight PDFs are generated from the same data as the web articles.
// This keeps the downloadable edition, sources and crawler text in sync.
import { company } from "@/data/site";
import { formatInsightDate, type Insight } from "@/data/insights";

export const insightPdfPath = (insight: Pick<Insight, "id">): string =>
  `/downloads/swisscoast-${insight.id}.pdf`;

export const insightPdfContent = (insight: Insight) => ({
  id: insight.id,
  company: company.name,
  website: company.url,
  contact: company.email,
  title: insight.title,
  type: insight.type,
  category: insight.category,
  date: formatInsightDate(insight.date),
  readTime: insight.readTime,
  audience: insight.audience,
  excerpt: insight.excerpt,
  keyTakeaways: insight.keyTakeaways,
  body: insight.body,
  sources: insight.sources,
  url: `${company.url}/blog/${insight.id}`,
  legal:
    "This Swisscoast AG publication is general information, not legal, tax, regulatory or investment advice. Source material remains the work of its respective publisher. Analysis and implementation perspectives are attributed to Swisscoast AG.",
});

/** Stable text whose fingerprint is embedded in the PDF to detect stale downloads. */
export const insightPdfSource = (insight: Insight): string => JSON.stringify(insightPdfContent(insight));
