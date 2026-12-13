import { describe, expect, it } from "vitest";
import { buildBreadcrumbSchema, buildPageSchema } from "@/lib/seo";
import { organizationId, websiteId } from "@/data/site";
import { insights } from "@/data/insights";

describe("machine-readable page relationships", () => {
  it("connects each page to the canonical website and company", () => {
    expect(buildPageSchema("Solutions", "Institutional solutions", "/services")).toMatchObject({
      "@type": "WebPage",
      "@id": "https://swisscoast.org/services#webpage",
      url: "https://swisscoast.org/services",
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
    });
  });

  it("supports specific page types without losing their shared identity", () => {
    expect(
      buildPageSchema("Insights", "Source-linked research", "/blog", "CollectionPage", {
        hasPart: [{ "@type": "Article", name: "Example" }],
      }),
    ).toMatchObject({
      "@type": "CollectionPage",
      hasPart: [{ "@type": "Article", name: "Example" }],
    });
  });

  it("numbers breadcrumbs from the homepage through the current page", () => {
    expect(
      buildBreadcrumbSchema("/solutions/public-asset-tokenization", [
        { name: "Solutions", path: "/services" },
        { name: "Public Asset Tokenization", path: "/solutions/public-asset-tokenization" },
      ]),
    ).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, name: "Home", item: "https://swisscoast.org/" },
        { position: 2, name: "Solutions", item: "https://swisscoast.org/services" },
        {
          position: 3,
          name: "Public Asset Tokenization",
          item: "https://swisscoast.org/solutions/public-asset-tokenization",
        },
      ],
    });
  });

  it("gives every article a branded search title of at most 60 characters", () => {
    for (const insight of insights) {
      expect(insight.seoTitle).toContain("Swisscoast");
      expect(insight.seoTitle.length).toBeLessThanOrEqual(60);
    }
  });
});
