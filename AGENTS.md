# Project rules

- Derive Academy overview totals from the learning module data so removing or adding modules cannot leave stale counts.
- Keep company facts, the claim, sectors, navigation and request buttons in `src/data/site.ts` and import them everywhere; restating them in a page lets copies drift apart.
- Give every external fact in `src/data/*` a `Source` (label + URL) and render it next to the statement; unsourced figures are not allowed on this site.
- After changing anything under `src/data` or `src/content`, run `bun run generate:content`; `public/llms.txt`, `public/llms-full.txt`, `public/sitemap.xml`, the press PDF, branded insight PDFs and the company block in `index.html` are generated from that data and are never edited by hand.
- Mark an insight with `pdf: true` only when it should have a branded download; the web article and PDF must share the same body and source list through `src/data/insightPdfs.ts`.
- Keep the source-based sovereign research series in one data module with an imported original-report asset; this keeps the four publications and their provenance consistent.
- Run `bun run test` before finishing content work; `src/test/content-rules.test.ts` guards the owner's content rules and detects a stale press PDF.
- Name custom utility classes without a `text-` prefix (`label-caps`, `heading-tight`); tailwind-merge otherwise treats them as a colour or size and drops real ones.
- Mark page-level tags in `index.html` with `data-fallback` and set the real ones through `Seo`; `main.tsx` removes the fallbacks so no page sends two descriptions, canonicals or company blocks.
- Keep reusable structured-data builders in `src/lib/seo.ts` and head rendering in `src/components/Seo.tsx`; separating them preserves Fast Refresh and makes schema relationships testable.
- Keep insight topic filters in the URL so filtered views survive reloads and can be shared.
- After dynamic module, chapter, quiz or tab changes, move keyboard focus to the newly displayed content; stale focus disorients keyboard and screen-reader users.
- Keep gradient backgrounds under `bg-gradient-*` utilities, separate from solid color utilities; shared names also generate hover variants and can destroy text contrast.
