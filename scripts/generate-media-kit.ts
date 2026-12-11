// Rebuilds public/swisscoast-media-kit.pdf from src/data/mediaKit.ts.
// Run with: bun scripts/generate-media-kit.ts   (needs python3 with reportlab and pillow)
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pressPdfContent, pressPdfSource, PRESS_PDF_PATH } from "../src/data/mediaKit";

const root = join(import.meta.dir, "..");
const fingerprint = createHash("sha256").update(pressPdfSource()).digest("hex");
const input = join(mkdtempSync(join(tmpdir(), "media-kit-")), "content.json");
writeFileSync(input, JSON.stringify({ ...pressPdfContent(), fingerprint }));

const result = spawnSync(
  "python3",
  [
    join(root, "scripts/build_media_kit_pdf.py"),
    input,
    join(root, "public", PRESS_PDF_PATH),
    join(root, "public/media-kit/swisscoast-logo.jpeg"),
    join(root, "public/media-kit/hero-swisscoast.jpg"),
  ],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
