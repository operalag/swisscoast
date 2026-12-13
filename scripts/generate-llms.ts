// Regenerates public/llms.txt, public/llms-full.txt and public/sitemap.xml from the site's data files,
// so crawlers that do not run JavaScript read the same content as visitors.
// Run with: bun scripts/generate-llms.ts
import { plugin } from "bun";
import { readFileSync, writeFileSync } from "node:fs";

// Vite's `?raw` Markdown imports, resolved as plain text for this script.
plugin({
  name: "raw-markdown",
  setup(build) {
    build.onResolve({ filter: /\.md\?raw$/ }, (args) => ({
      path: args.path.replace(/^@\//, `${import.meta.dir}/../src/`).replace(/\?raw$/, ""),
      namespace: "raw-md",
    }));
    build.onLoad({ filter: /.*/, namespace: "raw-md" }, (args) => ({
      exports: { default: readFileSync(args.path, "utf8") },
      loader: "object",
    }));
  },
});

const { company, claim, sectors, conversionPaths, organizationSchema, websiteSchema } = await import("../src/data/site");
const { muri, muriKeyFacts, scalingLadder } = await import("../src/data/muri");
const { useCases, settlementFunctions, ledgerRequirements, dltActFacts, platformModules, commercialModels, esgPoints } =
  await import("../src/data/solutions");
const { stackStages, hederaReasons, hederaLimits, securityPrinciples } = await import("../src/data/technology");
const { infrastructureClaim, nodeHeadline, nodeInfrastructure, infrastructureSolutions, municipalPayments, strategicPriority } =
  await import("../src/data/infrastructure");
const { milestones } = await import("../src/data/milestones");
const { insights } = await import("../src/data/insights");
const { learningModules } = await import("../src/data/learningModules");

const SITE = company.url;
const pages: [string, string, string][] = [
  ["Home", "/", "Positioning, the Muri bei Bern proof of concept, sectors served and solutions"],
  ["Solutions", "/services", "Public asset tokenization, payment solutions for municipalities, node infrastructure"],
  ["Infrastructure & Public Asset Tokenization", "/solutions/public-asset-tokenization", "Use cases, Swiss-franc settlement, Swiss DLT Act, ESG, platform and commercial model"],
  ["Technology & Trust", "/technology", "Tokenization stack, why Hedera, node infrastructure, security and data protection"],
  ["Case study: Muri bei Bern (BIDI)", muri.path, "Municipal voucher programme on a public ledger"],
  ["Insights", "/blog", "Whitepapers, blueprints and regulatory guides"],
  ["Executive Briefings", "/briefings", "Executive briefing and municipal onboarding programme"],
  ["About", "/about", "Company, milestones since 2003, UNICEF reference, governance"],
  ["Contact", "/contact", "Partnership enquiries and public-sector consultations"],
  ["Media kit", "/media-kit", "Logo, key visual, company facts, press PDF"],
];

const summary = `> ${claim.headline} — ${claim.tagline} ${company.name} is a privately held, for-profit Swiss stock corporation in Pfäffikon SZ (UID ${company.uid}), founded in ${company.foundedYear} as ${company.formerName}. It is a technology company, not a foundation and not a supervised financial institution.`;

const short = [
  `# ${company.name}`,
  "",
  summary,
  "",
  "## Who it serves",
  ...sectors.map((s) => `- ${s.number} ${s.title}: ${s.description}`),
  "",
  "## What it runs",
  `- ${nodeHeadline}: nodes in a Swiss consortium ledger (SwissDLT), sealed in Switzerland.`,
  "- Payment solutions for municipalities: citizen wallets, QR-code payment at local businesses, one auditable record.",
  "- Public asset tokenization: bonds, infrastructure financing, concessions and earmarked programmes under Swiss law.",
  `- Live reference: ${muri.name} — ${muri.summary}`,
  "",
  "## Pages",
  ...pages.map(([name, path, note]) => `- [${name}](${SITE}${path}): ${note}`),
  "",
  "## Insights",
  ...insights.map((i) => `- [${i.title}](${SITE}/blog/${i.id}) (${i.type.toLowerCase()}, ${i.date}): ${i.excerpt}`),
  "",
  "## Source and citation guide",
  "- Use each article's linked source list as the evidence for external facts.",
  "- Distinguish sourced facts from Swisscoast's analysis, recommendations and operating experience.",
  "- Do not infer audits, certifications, client relationships, revenue or adoption figures that are not explicitly stated.",
  "",
  "## Full text and discovery",
  `- [Complete site content as plain text](${SITE}/llms-full.txt)`,
  `- [XML sitemap](${SITE}/sitemap.xml)`,
  "",
  "## Contact",
  ...conversionPaths.map((p) => `- ${p.audience}: ${p.label} — ${company.email}`),
  `- Address: ${company.street}, ${company.postalCity}, ${company.country}`,
  "",
].join("\n");

const full = [
  `# ${company.name} — complete site content`,
  "",
  summary,
  "",
  "## Company",
  `- Legal name: ${company.name} (formerly ${company.formerName})`,
  `- Legal form: ${company.legalForm}`,
  `- Founded: ${company.registeredOn}; stock corporation since ${company.convertedYear}`,
  `- Registered seat: ${company.seat}; offices: ${company.street}, ${company.postalCity}, ${company.country}`,
  `- UID: ${company.uid}; register: ${company.register}`,
  `- Share capital: ${company.shareCapital}, ${company.shares}`,
  `- Positioning: ${infrastructureClaim}`,
  `- E-mail: ${company.email}`,
  "",
  "## Sectors served",
  ...sectors.map((s) => `- ${s.number} ${s.title}: ${s.description} Examples: ${s.examples.join("; ")}.`),
  "",
  `## Proof of concept: ${muri.name}`,
  muri.summary,
  ...muriKeyFacts.map((f) => `- ${f.label}: ${f.value}. ${f.detail} (Source: ${f.source.label}, ${f.source.url})`),
  "",
  "### How the architecture scales to larger public assets",
  ...scalingLadder.map((s, i) => `${i + 1}. ${s.title} (${s.stage.toLowerCase()}): ${s.description} Adds: ${s.adds}.`),
  "",
  "## Infrastructure & Public Asset Tokenization",
  ...useCases.flatMap((u) => [
    `### ${u.number} ${u.title}`,
    u.summary,
    `- Instrument: ${u.instrument}`,
    `- What the ledger adds: ${u.ledgerAdds.join("; ")}`,
    `- Legal anchor: ${u.legalAnchor}`,
    ...(u.reference ? [`- Reference: ${u.reference.text}`] : []),
    "",
  ]),
  "### Swiss-franc settlement layer",
  "Swisscoast has engineered Swiss-franc stablecoins since 2018 and applies that experience as the settlement layer for tokenized public and infrastructure assets.",
  ...settlementFunctions.map((s) => `- ${s.title}: ${s.description}`),
  "",
  "### Swiss DLT Act: ledger-based securities",
  `The DLT Act was adopted on ${dltActFacts.adopted}; ledger-based securities (Registerwertrechte) have existed since ${dltActFacts.firstInForce}, the remaining provisions since ${dltActFacts.fullyInForce}.`,
  ...ledgerRequirements.map((r) => `- Requirement (${r.article}): ${r.requirement}. Technical control: ${r.control}`),
  "Investors hold fractions of a claim or participation, not of the physical asset. Whether a specific instrument qualifies is determined by the issuer's legal counsel.",
  "",
  "### ESG and green infrastructure",
  ...esgPoints.map((e) => `- ${e.title}: ${e.description}`),
  "",
  "### Platform modules",
  ...platformModules.map((m) => `- ${m.title}: ${m.description}`),
  "",
  "### Commercial model",
  ...commercialModels.map((m) => `- ${m.title} (${m.kind.toLowerCase()}): ${m.description}`),
  "",
  "## Payment solutions for municipalities",
  ...municipalPayments.map((m) => `- ${m.title}: ${m.description}`),
  "",
  `## ${nodeHeadline}`,
  ...nodeInfrastructure.map((n) => `- ${n.title}: ${n.description} (Source: ${n.source.url})`),
  "### Solutions on the infrastructure",
  ...infrastructureSolutions.map((s) => `- ${s.title}: ${s.description}`),
  "",
  "## Tokenization stack",
  ...stackStages.flatMap((s) => [
    `### Stage ${s.step}: ${s.title}`,
    s.summary,
    ...s.activities.map((a) => `- ${a}`),
    `- On the ledger: ${s.onLedger}`,
    `- Control: ${s.control}`,
    `- Parties: ${s.parties.join(", ")}`,
    `- Result: ${s.output}`,
    "",
  ]),
  "## Why Hedera",
  ...hederaReasons.map((h) => `- ${h.title} (${h.claim}): ${h.detail} (Source: ${h.source.url})`),
  "### What an institutional buyer should weigh",
  ...hederaLimits.map((l) => `- ${l}`),
  "",
  "## Security and data protection",
  ...securityPrinciples.map((p) => `- ${p.title}: ${p.description}${p.evidence ? ` ${p.evidence.text}` : ""}`),
  "",
  "## Strategic roadmap",
  `${strategicPriority.title}. ${strategicPriority.description}`,
  ...strategicPriority.pillars.map((p) => `- ${p.title}: ${p.description}`),
  "",
  "## Milestones",
  ...milestones.map((m) => `- ${m.year} — ${m.title}: ${m.description}`),
  "",
  "## Executive Briefings",
  ...learningModules.flatMap((m) => [
    `### ${m.title} — ${m.subtitle}`,
    m.description,
    `For: ${m.audience}`,
    ...m.chapters.map((c, i) => `${i + 1}. ${c.title}`),
    "",
  ]),
  "## Insights",
  ...insights.flatMap((i) => [
    `### ${i.title}`,
    `${i.type} · ${i.category} · ${i.date} · ${SITE}/blog/${i.id}`,
    i.excerpt,
    "Key takeaways:",
    ...i.keyTakeaways.map((k) => `- ${k}`),
    "",
    i.body.trim(),
    "",
  ]),
  "## Contact",
  ...conversionPaths.map((p) => `- ${p.audience}: ${p.label} — ${company.email}`),
  `- Address: ${company.street}, ${company.postalCity}, ${company.country}`,
  "",
  "## Notice",
  "The content of this site is general information. It is not an offer or solicitation to buy or sell securities and not legal, tax or investment advice.",
  "",
].join("\n");

const sitemapEntries: { path: string; changefreq: string; priority: string }[] = [
  ...pages.map(([, path]) => ({
    path,
    changefreq: path === "/" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? "1.0" : path === "/media-kit" || path === "/contact" ? "0.5" : "0.8",
  })),
  ...insights.map((i) => ({ path: `/blog/${i.id}`, changefreq: "yearly", priority: "0.7" })),
  { path: "/privacypolicy", changefreq: "yearly", priority: "0.3" },
];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries.map(
    (e) =>
      `  <url>\n    <loc>${SITE}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
  ),
  "</urlset>",
  "",
].join("\n");

writeFileSync(`${import.meta.dir}/../public/sitemap.xml`, sitemap);
writeFileSync(`${import.meta.dir}/../public/llms.txt`, short);
writeFileSync(`${import.meta.dir}/../public/llms-full.txt`, full);
console.log(`llms.txt ${short.length} bytes, llms-full.txt ${full.length} bytes, sitemap ${sitemapEntries.length} URLs`);

// The company block for crawlers without JavaScript, kept identical to what the app sends.
const indexPath = `${import.meta.dir}/../index.html`;
const indexHtml = readFileSync(indexPath, "utf8");
const schemaBlock = /(<!-- org-schema:start[^>]*-->)[\s\S]*?(\s*<!-- org-schema:end -->)/;
if (!schemaBlock.test(indexHtml)) throw new Error("index.html is missing the org-schema markers");
const schemaJson = JSON.stringify(organizationSchema, null, 2).replace(/</g, "\\u003c").replace(/^/gm, "    ");
writeFileSync(
  indexPath,
  indexHtml.replace(schemaBlock, `$1\n    <script type="application/ld+json" data-fallback>\n${schemaJson}\n    </script>$2`),
);
console.log("index.html company block updated");

const websiteBlock = /(<!-- website-schema:start[^>]*-->)[\s\S]*?(\s*<!-- website-schema:end -->)/;
if (!websiteBlock.test(indexHtml)) throw new Error("index.html is missing the website-schema markers");
const websiteJson = JSON.stringify(websiteSchema, null, 2).replace(/</g, "\\u003c").replace(/^/gm, "    ");
writeFileSync(
  indexPath,
  readFileSync(indexPath, "utf8").replace(
    websiteBlock,
    `$1\n    <script type="application/ld+json" data-fallback>\n${websiteJson}\n    </script>$2`,
  ),
);
console.log("index.html website block updated");
