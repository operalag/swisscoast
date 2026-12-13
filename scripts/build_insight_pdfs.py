"""Render branded, source-linked A4 PDFs from the insight JSON emitted by Bun."""
import json
import re
import subprocess
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    Image,
    ListFlowable,
    ListItem,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

NAVY = HexColor("#08162B")
INK = HexColor("#0C1E3B")
OCEAN = HexColor("#104D93")
SKY = HexColor("#2BB3F3")
MUTED = HexColor("#405677")
LINE = HexColor("#CFDDEC")
PALE = HexColor("#E3F2FC")
SNOW = HexColor("#FBFCFE")
WHITE = colors.white
W, H = A4
M = 18 * mm
INNER = W - 2 * M


def font_path(weight="normal", slant="normal"):
    pattern = "DejaVu Sans"
    if weight == "bold":
        pattern += ":bold"
    elif slant == "italic":
        pattern += ":italic"
    return subprocess.check_output(["fc-match", "-f", "%{file}", pattern], text=True).strip()


pdfmetrics.registerFont(TTFont("DVS", font_path()))
pdfmetrics.registerFont(TTFont("DVS-Bold", font_path(weight="bold")))
pdfmetrics.registerFont(TTFont("DVS-Italic", font_path(slant="italic")))
pdfmetrics.registerFontFamily("DVS", normal="DVS", bold="DVS-Bold", italic="DVS-Italic", boldItalic="DVS-Bold")


def ps(name, size, leading=None, color=INK, font="DVS", **kwargs):
    kwargs.setdefault("spaceAfter", 0)
    return ParagraphStyle(
        name,
        fontName=font,
        fontSize=size,
        leading=leading or size * 1.45,
        textColor=color,
        alignment=TA_LEFT,
        **kwargs,
    )


STYLES = {
    "cover_label": ps("cover_label", 8, 11, SKY, "DVS-Bold", spaceAfter=12),
    "cover_title": ps("cover_title", 27, 34, WHITE),
    "cover_lead": ps("cover_lead", 12, 18, HexColor("#D6E9FA")),
    "cover_meta": ps("cover_meta", 8.5, 13, HexColor("#D6E9FA")),
    "eyebrow": ps("eyebrow", 8, 11, OCEAN, "DVS-Bold", spaceAfter=8),
    "h2": ps("h2", 18, 23, INK, "DVS", spaceBefore=16, spaceAfter=9, keepWithNext=True),
    "h3": ps("h3", 12.5, 17, INK, "DVS-Bold", spaceBefore=12, spaceAfter=6, keepWithNext=True),
    "body": ps("body", 9.4, 14.7, MUTED, spaceAfter=9),
    "bullet": ps("bullet", 9.2, 14.2, MUTED),
    "quote": ps("quote", 10, 15.5, INK, "DVS-Italic", leftIndent=12, rightIndent=8),
    "takeaway": ps("takeaway", 9.5, 14.5, INK),
    "source": ps("source", 8.8, 13, MUTED, spaceAfter=2),
    "source_url": ps("source_url", 6.8, 10, OCEAN, wordWrap="CJK", spaceAfter=8),
    "table": ps("table", 7.4, 10.5, MUTED),
    "table_head": ps("table_head", 7.2, 10, INK, "DVS-Bold"),
    "legal": ps("legal", 7.5, 11, MUTED),
}

LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")


def inline(text):
    """Small, deterministic Markdown-inline renderer for ReportLab paragraphs."""
    value = escape(text.strip())
    value = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", value)
    value = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<i>\1</i>", value)

    def replace_link(match):
        label, url = match.group(1), match.group(2)
        if label.isdigit():
            return f'<super><link href="{url}" color="#104D93">[{label}]</link></super>'
        return f'<link href="{url}" color="#104D93"><u>{label}</u></link>'

    return LINK.sub(replace_link, value)


def paragraph(text, style="body"):
    return Paragraph(inline(text), STYLES[style])


def table_block(rows):
    parsed = [[cell.strip() for cell in row.strip().strip("|").split("|")] for row in rows]
    if len(parsed) > 1 and all(re.fullmatch(r":?-{3,}:?", cell.replace(" ", "")) for cell in parsed[1]):
        parsed.pop(1)
    columns = max(len(row) for row in parsed)
    parsed = [row + [""] * (columns - len(row)) for row in parsed]
    data = [
        [Paragraph(inline(cell), STYLES["table_head" if r == 0 else "table"]) for cell in row]
        for r, row in enumerate(parsed)
    ]
    widths = [INNER / columns] * columns
    table = Table(data, colWidths=widths, repeatRows=1, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PALE),
        ("TEXTCOLOR", (0, 0), (-1, 0), INK),
        ("GRID", (0, 0), (-1, -1), 0.35, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    return [Spacer(1, 5), table, Spacer(1, 13)]


def is_special(lines, index):
    line = lines[index]
    return (
        line.startswith(("## ", "### ", "> ", "---"))
        or bool(re.match(r"^[-*] |\d+\. ", line))
        or (line.startswith("|") and index + 1 < len(lines) and lines[index + 1].startswith("|"))
    )


def markdown_flowables(markdown):
    lines = markdown.splitlines()
    result = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        if line.startswith("## "):
            result.append(Paragraph(inline(line[3:]), STYLES["h2"]))
            i += 1
            continue
        if line.startswith("### "):
            result.append(Paragraph(inline(line[4:]), STYLES["h3"]))
            i += 1
            continue
        if line == "---":
            result.extend([Spacer(1, 7), HRFlowable(width="100%", thickness=0.5, color=LINE), Spacer(1, 10)])
            i += 1
            continue
        if line.startswith("|") and i + 1 < len(lines) and lines[i + 1].startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i].strip())
                i += 1
            result.extend(table_block(rows))
            continue
        if re.match(r"^[-*] |\d+\. ", line):
            ordered = bool(re.match(r"^\d+\. ", line))
            items = []
            pattern = r"^\d+\. " if ordered else r"^[-*] "
            while i < len(lines) and re.match(pattern, lines[i].strip()):
                text = re.sub(pattern, "", lines[i].strip())
                items.append(ListItem(paragraph(text, "bullet"), leftIndent=10))
                i += 1
            result.append(ListFlowable(
                items,
                bulletType="1" if ordered else "bullet",
                start="1",
                leftIndent=18,
                bulletFontName="DVS",
                bulletFontSize=8,
                bulletColor=OCEAN,
                spaceAfter=10,
            ))
            continue
        if line.startswith("> "):
            quotes = []
            while i < len(lines) and lines[i].strip().startswith("> "):
                quotes.append(lines[i].strip()[2:])
                i += 1
            quote = Paragraph(inline(" ".join(quotes)), STYLES["quote"])
            box = Table([[quote]], colWidths=[INNER])
            box.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, -1), PALE),
                ("LINEBEFORE", (0, 0), (0, -1), 2, OCEAN),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]))
            result.extend([box, Spacer(1, 12)])
            continue

        text_lines = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not is_special(lines, i):
            text_lines.append(lines[i].strip())
            i += 1
        result.append(paragraph(" ".join(text_lines)))
    return result


def draw_logo(canvas, logo_path, x, y, size):
    canvas.saveState()
    disc = canvas.beginPath()
    disc.circle(x + size / 2, y + size / 2, size / 2)
    canvas.clipPath(disc, stroke=0, fill=0)
    canvas.drawImage(logo_path, x, y, width=size, height=size, mask="auto")
    canvas.restoreState()


def build_document(data, out_dir, logo_path):
    output = out_dir / f"swisscoast-{data['id']}.pdf"
    doc = SimpleDocTemplate(
        str(output),
        pagesize=A4,
        leftMargin=M,
        rightMargin=M,
        topMargin=25 * mm,
        bottomMargin=21 * mm,
        title=f"{data['title']} | {data['company']}",
        author=data["company"],
        subject=data["excerpt"],
        keywords=f"swisscoast-insight:{data['id']}:{data['fingerprint']}",
        invariant=1,
    )

    def cover(canvas, _doc):
        canvas.saveState()
        canvas.setFillColor(NAVY)
        canvas.rect(0, 0, W, H, stroke=0, fill=1)
        canvas.setFillColor(SKY)
        canvas.rect(0, H - 7, W, 7, stroke=0, fill=1)
        draw_logo(canvas, logo_path, M, H - 25 * mm, 11 * mm)
        canvas.setFillColor(WHITE)
        canvas.setFont("DVS-Bold", 9)
        canvas.drawString(M + 16 * mm, H - 20 * mm, data["company"].upper())
        canvas.setFillColor(SKY)
        canvas.setFont("DVS", 7)
        canvas.drawRightString(W - M, H - 20 * mm, "ENGINEERED IN SWITZERLAND SINCE 2003")
        canvas.setStrokeColor(HexColor("#29415F"))
        canvas.line(M, 21 * mm, W - M, 21 * mm)
        canvas.setFillColor(HexColor("#A9C6E2"))
        canvas.setFont("DVS", 7)
        canvas.drawString(M, 15 * mm, data["url"])
        canvas.drawRightString(W - M, 15 * mm, "SOURCE-LINKED PUBLICATION")
        canvas.restoreState()

    def later(canvas, _doc):
        canvas.saveState()
        canvas.setFillColor(SNOW)
        canvas.rect(0, 0, W, H, stroke=0, fill=1)
        canvas.setFillColor(NAVY)
        canvas.rect(0, H - 5, W, 5, stroke=0, fill=1)
        draw_logo(canvas, logo_path, M, H - 16 * mm, 7 * mm)
        canvas.setFillColor(INK)
        canvas.setFont("DVS-Bold", 7.5)
        canvas.drawString(M + 10 * mm, H - 12.5 * mm, data["company"].upper())
        canvas.setFillColor(MUTED)
        canvas.setFont("DVS", 7)
        canvas.drawRightString(W - M, H - 12.5 * mm, f"{data['type']} · {data['category']}")
        canvas.setStrokeColor(LINE)
        canvas.line(M, 16 * mm, W - M, 16 * mm)
        canvas.setFillColor(MUTED)
        canvas.setFont("DVS", 7)
        canvas.drawString(M, 10.5 * mm, f"{data['website'].replace('https://', '')} · {data['contact']}")
        canvas.drawRightString(W - M, 10.5 * mm, f"Page {canvas.getPageNumber() - 1}")
        canvas.restoreState()

    story = [
        Spacer(1, 25 * mm),
        Paragraph(f"{data['type']} · {data['category']}", STYLES["cover_label"]),
        Paragraph(inline(data["title"]), STYLES["cover_title"]),
        Spacer(1, 9 * mm),
        Paragraph(inline(data["excerpt"]), STYLES["cover_lead"]),
        Spacer(1, 12 * mm),
        Paragraph(f"Published {data['date']} · {data['readTime']}", STYLES["cover_meta"]),
        Spacer(1, 3 * mm),
        Paragraph(f"Written for: {inline(data['audience'])}", STYLES["cover_meta"]),
        PageBreak(),
        Paragraph("KEY TAKEAWAYS", STYLES["eyebrow"]),
    ]

    takeaway_items = [ListItem(Paragraph(inline(item), STYLES["takeaway"]), leftIndent=10) for item in data["keyTakeaways"]]
    takeaways = ListFlowable(takeaway_items, bulletType="bullet", leftIndent=17, bulletColor=OCEAN, bulletFontSize=8)
    takeaway_box = Table([[takeaways]], colWidths=[INNER])
    takeaway_box.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PALE),
        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 14),
        ("RIGHTPADDING", (0, 0), (-1, -1), 14),
        ("TOPPADDING", (0, 0), (-1, -1), 13),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 13),
    ]))
    story.extend([takeaway_box, Spacer(1, 8)])
    story.extend(markdown_flowables(data["body"]))
    story.extend([Spacer(1, 8), HRFlowable(width="100%", thickness=0.6, color=LINE), Spacer(1, 12)])
    story.append(Paragraph("SOURCES & FURTHER READING", STYLES["eyebrow"]))
    for index, source in enumerate(data["sources"], start=1):
        label = escape(source["label"])
        url = escape(source["url"])
        story.append(Paragraph(
            f'{index}. <link href="{url}" color="#104D93"><u>{label}</u></link>',
            STYLES["source"],
        ))
        story.append(Paragraph(url, STYLES["source_url"]))
    story.extend([
        Spacer(1, 8),
        HRFlowable(width="100%", thickness=0.5, color=LINE),
        Spacer(1, 9),
        Paragraph(inline(data["legal"]), STYLES["legal"]),
        Spacer(1, 5),
        Paragraph(f'Web edition: <link href="{data["url"]}" color="#104D93">{data["url"]}</link>', STYLES["legal"]),
    ])
    doc.build(story, onFirstPage=cover, onLaterPages=later)
    print(f"wrote {output}")


content_path, output_dir, logo = sys.argv[1:4]
with open(content_path, encoding="utf-8") as handle:
    documents = json.load(handle)
out = Path(output_dir)
out.mkdir(parents=True, exist_ok=True)
for document in documents:
    build_document(document, out, logo)
