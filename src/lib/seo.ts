import { company, organizationId, websiteId } from "@/data/site";

export type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export interface Breadcrumb {
  name: string;
  path: string;
}

const SITE = company.url;

export const buildPageSchema = (
  title: string,
  description: string,
  path: string,
  pageType: PageType = "WebPage",
  pageData: Record<string, unknown> = {},
) => ({
  "@context": "https://schema.org",
  "@type": pageType,
  "@id": `${SITE}${path}#webpage`,
  url: `${SITE}${path}`,
  name: title,
  description,
  inLanguage: "en",
  isPartOf: { "@id": websiteId },
  about: { "@id": organizationId },
  ...pageData,
});

export const buildBreadcrumbSchema = (path: string, breadcrumbs: Breadcrumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${SITE}${path}#breadcrumb`,
  itemListElement: [{ name: "Home", path: "/" }, ...breadcrumbs].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE}${item.path}`,
  })),
});
