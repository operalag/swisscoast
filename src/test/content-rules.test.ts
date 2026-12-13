// Rules the company set for what the website may and may not say.
// Each test guards one rule; the wording comes from the owner's instructions.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { briefingTotals, learningModules } from "@/data/learningModules";
import { insights } from "@/data/insights";
import { insightPdfPath, insightPdfSource } from "@/data/insightPdfs";
import { sovereignResearch, sovereignResearchSource } from "@/data/sovereignResearch";
import { PRESS_PDF_PATH, pressPdfSource } from "@/data/mediaKit";
import {
  claim,
  company,
  conversionPaths,
  organizationId,
  organizationSchema,
  sectors,
  websiteId,
  websiteSchema,
  yearsInOperation,
} from "@/data/site";

const root = process.cwd();
const TEXT_FILES = new Set([".ts", ".tsx", ".md", ".css", ".html", ".txt", ".xml", ".json", ".svg"]);

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return full === join(root, "src/test") ? [] : walk(full);
    return TEXT_FILES.has(extname(full)) ? [full] : [];
  });

/** Everything a visitor, a search engine or an AI crawler can read. */
const published = [...walk(join(root, "src")), ...walk(join(root, "public")), join(root, "index.html")].map((file) => ({
  file: relative(root, file),
  text: readFileSync(file, "utf8"),
}));

const filesMentioning = (pattern: RegExp): string[] =>
  published.filter(({ text }) => pattern.test(text)).map(({ file }) => file);

describe("references that must not appear", () => {
  it("scans the site content", () => {
    expect(published.length).toBeGreaterThan(50);
    expect(filesMentioning(/Swisscoast AG/)).toContain("src/data/site.ts");
  });

  it("has no retail or meme-crypto references (DogeOS, DogeCompass)", () => {
    expect(filesMentioning(/doge/i)).toEqual([]);
  });

  it("names no stablecoin products (HLiquity, HCHF, HLQT, dCHF)", () => {
    expect(filesMentioning(/hliquity|hchf|hlqt|dchf/i)).toEqual([]);
  });

  it("does not mention HORUS", () => {
    expect(filesMentioning(/\bhorus\b/i)).toEqual([]);
  });

  it("has no GitHub links", () => {
    expect(filesMentioning(/github\.com/i)).toEqual([]);
  });

  it("never offers an investor deck or RWA thesis", () => {
    expect(filesMentioning(/investor deck|rwa thesis/i)).toEqual([]);
  });

  it("names no people of the company", () => {
    expect(filesMentioning(/caradonna|eyholzer|stulz|deiss|camacho|gmünder|gmuender|habegger|wegmann/i)).toEqual([]);
  });

  it("has no confetti or other game effects in the briefings", () => {
    expect(filesMentioning(/confetti/i)).toEqual([]);
  });
});

describe("positioning", () => {
  it("uses the institutional claim", () => {
    expect(claim.headline).toBe(
      "Institutional DLT Infrastructure for Sovereign Assets, Public Utilities & Real-World Tokenization",
    );
    expect(claim.tagline).toBe("Engineered in Switzerland since 2003.");
  });

  it("serves the four sectors, in this order", () => {
    expect(sectors.map((sector) => `${sector.number} ${sector.title}`)).toEqual([
      "01 Municipalities & Governments",
      "02 Infrastructure & Utilities",
      "03 Financial Institutions & Issuers",
      "04 International Organizations & Foundations",
    ]);
  });

  it("offers exactly the two audience-specific requests, both to the office address", () => {
    expect(conversionPaths.map((path) => path.label)).toEqual([
      "Get in Touch as a Partner",
      "Schedule a Public Sector / Infrastructure Consultation",
    ]);
    for (const path of conversionPaths) expect(path.href.startsWith("mailto:office@swisscoast.ch?")).toBe(true);
  });

  it("dates the company from its 2003 registration", () => {
    expect(company.foundedYear).toBe(2003);
    expect(yearsInOperation(new Date("2026-12-11"))).toBe(23);
  });
});

describe("figures derived from data", () => {
  it("publishes three reports based on the supplied sovereign-assets research", () => {
    expect(sovereignResearch.filter((item) => item.type === "REPORT")).toHaveLength(3);
  });

  it("publishes one case study in the source-based series", () => {
    expect(sovereignResearch.filter((item) => item.type === "CASE STUDY")).toHaveLength(1);
  });

  it("links the original source report from every piece in the series", () => {
    expect(sovereignResearchSource.url).toMatch(/^https:\/\/swisscoast\.org\/__l5e\/assets-v1\/.+\.pdf$/);
    for (const item of sovereignResearch) expect(item.sources).toContainEqual(sovereignResearchSource);
  });

  it("offers a branded PDF for every piece in the series", () => {
    expect(sovereignResearch.map((item) => item.pdf)).toEqual([true, true, true, true]);
  });

  it("takes the briefing overview totals from the modules themselves", () => {
    const chapters = learningModules.flatMap((module) => module.chapters);
    expect(briefingTotals).toEqual({
      modules: learningModules.length,
      chapters: chapters.length,
      questions: chapters.reduce((sum, chapter) => sum + chapter.quiz.length, 0),
      keyTerms: chapters.reduce((sum, chapter) => sum + chapter.flashCards.length, 0),
    });
  });

  it("ships a press PDF built from the current media kit text", () => {
    const fingerprint = createHash("sha256").update(pressPdfSource()).digest("hex");
    const pdf = readFileSync(join(root, "public", PRESS_PDF_PATH), "latin1");
    expect(pdf).toContain(`swisscoast-press-kit:${fingerprint}`);
  });

  it("ships every branded insight PDF from the current article and source list", () => {
    for (const insight of insights.filter((item) => item.pdf)) {
      expect(insight.sources.length).toBeGreaterThan(0);
      const fingerprint = createHash("sha256").update(insightPdfSource(insight)).digest("hex");
      const pdf = readFileSync(join(root, "public", insightPdfPath(insight)), "latin1");
      expect(pdf).toContain(`swisscoast-insight:${insight.id}:${fingerprint}`);
    }
  });

  it("gives crawlers without JavaScript the same company and website identities the pages send", () => {
    const html = readFileSync(join(root, "index.html"), "utf8");
    const organizationBlock = html.match(/<!-- org-schema:start[^>]*-->\s*<script[^>]*>([\s\S]*?)<\/script>/);
    const websiteBlock = html.match(/<!-- website-schema:start[^>]*-->\s*<script[^>]*>([\s\S]*?)<\/script>/);
    expect(organizationBlock).not.toBeNull();
    expect(websiteBlock).not.toBeNull();
    expect(JSON.parse(organizationBlock![1])).toEqual(organizationSchema);
    expect(JSON.parse(websiteBlock![1])).toEqual(websiteSchema);
    expect(organizationSchema["@id"]).toBe(organizationId);
    expect(websiteSchema.publisher).toEqual({ "@id": organizationId });
    expect(websiteSchema["@id"]).toBe(websiteId);
  });

  it("keeps retired investor navigation out of the non-JavaScript fallback", () => {
    expect(readFileSync(join(root, "index.html"), "utf8")).not.toContain('href="/investors"');
  });

  it("omits sitemap modification dates unless a page has a real content-change timestamp", () => {
    const sitemap = readFileSync(join(root, "public/sitemap.xml"), "utf8");
    expect(sitemap).not.toContain("<lastmod>");
    for (const insight of insights) expect(sitemap).toContain(`${company.url}/blog/${insight.id}`);
  });
});
