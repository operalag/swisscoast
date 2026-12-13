// Rebuilds every insight marked `pdf: true` from the same data as its web article.
// Run with: bun scripts/generate-insight-pdfs.ts (needs python3 with reportlab and pillow)
import { plugin } from "bun";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

plugin({
  name: "raw-markdown-for-insight-pdfs",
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

const { insights } = await import("../src/data/insights");
const { insightPdfContent, insightPdfSource } = await import("../src/data/insightPdfs");
const selected = insights.filter((insight) => insight.pdf);

if (selected.length === 0) {
  console.log("No insights are marked for branded PDF generation.");
  process.exit(0);
}

const root = join(import.meta.dir, "..");
const input = join(mkdtempSync(join(tmpdir(), "insight-pdfs-")), "content.json");
const documents = selected.map((insight) => ({
  ...insightPdfContent(insight),
  fingerprint: createHash("sha256").update(insightPdfSource(insight)).digest("hex"),
}));
writeFileSync(input, JSON.stringify(documents));

const result = spawnSync(
  "python3",
  [
    join(root, "scripts/build_insight_pdfs.py"),
    input,
    join(root, "public", "downloads"),
    join(root, "public/media-kit/swisscoast-logo.jpeg"),
  ],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
