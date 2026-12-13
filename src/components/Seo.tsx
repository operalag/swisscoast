import { Helmet } from "react-helmet-async";
import { company, organizationSchema } from "@/data/site";
import { buildBreadcrumbSchema, buildPageSchema } from "@/lib/seo";
import type { Breadcrumb, PageType } from "@/lib/seo";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  type?: "website" | "article";
  pageType?: PageType;
  pageData?: Record<string, unknown>;
  breadcrumbs?: Breadcrumb[];
  noindex?: boolean;
}

const SITE = company.url;

const Seo = ({
  title,
  description,
  path,
  keywords,
  jsonLd,
  type = "website",
  pageType = "WebPage",
  pageData,
  breadcrumbs = [],
  noindex = false,
}: SeoProps) => {
  const url = `${SITE}${path}`;
  const pageSchema = buildPageSchema(title, description, path, pageType, pageData);
  const specificBlocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const blocks = noindex
    ? [organizationSchema]
    : [
        organizationSchema,
        pageSchema,
        ...(breadcrumbs.length ? [buildBreadcrumbSchema(path, breadcrumbs)] : []),
        ...specificBlocks,
      ];

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}
      />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {blocks.map((block, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
