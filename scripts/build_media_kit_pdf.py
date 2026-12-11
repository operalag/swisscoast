"""Renders the two-page press PDF. Called by scripts/generate-media-kit.ts with the content as JSON."""
import io
import json
import sys

from PIL import Image
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

content_path, out_path, logo_path, visual_path = sys.argv[1:5]
with open(content_path, encoding="utf-8") as handle:
    data = json.load(handle)

NAVY = HexColor("#08162B")
INK = HexColor("#0C1E3B")
OCEAN = HexColor("#104D93")
SKY = HexColor("#2BB3F3")
MUTED = HexColor("#405677")
LINE = HexColor("#CFDDEC")
PALE = HexColor("#E3F2FC")
SNOW = HexColor("#FBFCFE")

W, H = A4
M = 48
INNER = W - 2 * M


def esc(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def style(size, leading, color=INK, font="Helvetica"):
    return ParagraphStyle("s", fontName=font, fontSize=size, leading=leading, textColor=color, alignment=TA_LEFT)


def para(c, text, x, top, width, st):
    """Draws wrapped text with its top edge at `top`; returns the y below it."""
    p = Paragraph(esc(text), st)
    _, height = p.wrap(width, H)
    p.drawOn(c, x, top - height)
    return top - height


def label(c, text, x, y, color=OCEAN):
    c.setFont("Helvetica-Bold", 7.5)
    c.setFillColor(color)
    c.drawString(x, y, text.upper(), charSpace=0.8)


def cover_crop(path, width, height, max_px=1600):
    """Crops an image to the target aspect ratio (like CSS object-fit: cover) and returns it as JPEG."""
    image = Image.open(path).convert("RGB")
    target = width / height
    iw, ih = image.size
    if iw / ih > target:
        new_w = int(ih * target)
        left = (iw - new_w) // 2
        image = image.crop((left, 0, left + new_w, ih))
    else:
        new_h = int(iw / target)
        top = (ih - new_h) // 2
        image = image.crop((0, top, iw, top + new_h))
    if image.width > max_px:
        image = image.resize((max_px, int(max_px / target)), Image.LANCZOS)
    buffer = io.BytesIO()
    image.save(buffer, "JPEG", quality=85)
    buffer.seek(0)
    return ImageReader(buffer)


def footer(c, page):
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(M, 46, W - M, 46)
    c.setFont("Helvetica", 7.5)
    c.setFillColor(MUTED)
    c.drawString(M, 32, f"{data['company']}  ·  {data['website'].replace('https://', '')}  ·  {data['contact']}")
    c.drawRightString(W - M, 32, f"Press kit  ·  {page} / 2")


c = canvas.Canvas(out_path, pagesize=A4, invariant=1)
c.setTitle(f"{data['company']} — Press kit")
c.setAuthor(data["company"])
c.setSubject(f"{data['headline']} — {data['tagline']}")
c.setKeywords(f"swisscoast-press-kit:{data['fingerprint']}")

# ---------------------------------------------------------------- page 1
BAND = 272
c.setFillColor(SNOW)
c.rect(0, 0, W, H, stroke=0, fill=1)
c.drawImage(cover_crop(visual_path, W, BAND), 0, H - BAND, width=W, height=BAND)
c.saveState()
c.setFillColor(NAVY)
c.setFillAlpha(0.66)
c.rect(0, H - BAND, W, BAND, stroke=0, fill=1)
c.restoreState()

# The logo file is a disc on a white square; clip it to the disc so no white corners show on the photo.
c.saveState()
disc = c.beginPath()
disc.circle(M + 15, H - M - 15, 15)
c.clipPath(disc, stroke=0, fill=0)
c.drawImage(ImageReader(logo_path), M, H - M - 30, width=30, height=30)
c.restoreState()
c.setFillColor(white)
c.setFont("Helvetica-Bold", 9)
c.drawString(M + 42, H - M - 19, data["company"].upper(), charSpace=1.2)
c.setFont("Helvetica", 8)
c.drawRightString(W - M, H - M - 19, "PRESS KIT")

y = para(c, data["headline"], M, H - 122, INNER - 60, style(24, 29, white))
para(c, data["tagline"], M, y - 14, INNER, style(12.5, 17, HexColor("#D6E9FA")))

y = H - BAND - 40
label(c, "About", M, y)
y = para(c, data["boilerplate"], M, y - 12, INNER, style(10.5, 16.5))

y -= 34
label(c, "Company facts", M, y)
y -= 14
for name, value in data["facts"]:
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(M, y, W - M, y)
    c.setFont("Helvetica", 8.5)
    c.setFillColor(MUTED)
    c.drawString(M, y - 15, name)
    bottom = para(c, value, M + 130, y - 5.5, INNER - 130, style(9.5, 13.5))
    y = min(bottom, y - 19) - 6
c.line(M, y, W - M, y)

y -= 32
label(c, "What we run", M, y)
y = para(c, data["operations"]["title"], M, y - 12, INNER, style(17, 21))
y -= 18
gap = 16
col3 = (INNER - 2 * gap) / 3
lowest = y
for index, (title, text) in enumerate(data["operations"]["items"]):
    x = M + index * (col3 + gap)
    c.setStrokeColor(SKY)
    c.setLineWidth(1.4)
    c.line(x, y, x + 26, y)
    below = para(c, title, x, y - 10, col3, style(10.5, 13.5, INK, "Helvetica-Bold"))
    below = para(c, text, x, below - 4, col3, style(8.8, 12.5, MUTED))
    lowest = min(lowest, below)

footer(c, 1)
c.showPage()

# ---------------------------------------------------------------- page 2
c.setFillColor(SNOW)
c.rect(0, 0, W, H, stroke=0, fill=1)
c.setFillColor(NAVY)
c.rect(0, H - 8, W, 8, stroke=0, fill=1)

y = H - 70
label(c, "Who we serve", M, y)
y -= 14
col = (INNER - 20) / 2
row_top = y
for index, sector in enumerate(data["sectors"]):
    x = M + (index % 2) * (col + 20)
    if index % 2 == 0 and index > 0:
        row_top = row_bottom - 16
    c.setFont("Helvetica-Bold", 8)
    c.setFillColor(SKY)
    c.drawString(x, row_top - 9, sector["number"])
    below = para(c, sector["title"], x + 20, row_top, col - 20, style(10.5, 13.5, INK, "Helvetica-Bold"))
    below = para(c, sector["description"], x + 20, below - 3, col - 20, style(8.8, 12.5, MUTED))
    row_bottom = below if index % 2 == 0 else min(row_bottom, below)
lowest = row_bottom

y = lowest - 34
ref = data["reference"]
box_top = y
text_w = INNER - 44
probe = 22 + 12
for text, st in (
    (ref["name"], style(15, 19, white)),
    (ref["headline"], style(10.5, 14.5, HexColor("#D6E9FA"))),
    (ref["summary"], style(9.5, 14, white)),
):
    probe += Paragraph(esc(text), st).wrap(text_w, H)[1] + 8
box_h = probe + 34
c.setFillColor(NAVY)
c.roundRect(M, box_top - box_h, INNER, box_h, 6, stroke=0, fill=1)
label(c, "Lead reference · GovTech", M + 22, box_top - 26, SKY)
yy = para(c, ref["name"], M + 22, box_top - 36, text_w, style(15, 19, white))
yy = para(c, ref["headline"], M + 22, yy - 6, text_w, style(10.5, 14.5, HexColor("#D6E9FA")))
yy = para(c, ref["summary"], M + 22, yy - 10, text_w, style(9.5, 14, white))
c.setFont("Helvetica", 8.5)
c.setFillColor(SKY)
c.drawString(M + 22, yy - 20, ref["url"].replace("https://", ""))
c.linkURL(ref["url"], (M + 22, yy - 24, M + 22 + 260, yy - 10), relative=0)

y = box_top - box_h - 34
label(c, "Requests", M, y)
y -= 14
half = (INNER - 20) / 2
lowest = y
for index, request in enumerate(data["requests"]):
    x = M + index * (half + 20)
    c.setFillColor(PALE)
    block_h = 62
    c.roundRect(x, y - block_h, half, block_h, 5, stroke=0, fill=1)
    label(c, request["audience"], x + 14, y - 20)
    para(c, request["label"], x + 14, y - 27, half - 28, style(10, 13.5, INK, "Helvetica-Bold"))
    lowest = min(lowest, y - block_h)
y = para(
    c,
    f"Both requests go to {data['contact']}.",
    M,
    lowest - 10,
    INNER,
    style(8.8, 12.5, MUTED),
)

y -= 30
label(c, "Usage guidelines", M, y)
y -= 12
for rule in data["guidelines"]:
    c.setFillColor(OCEAN)
    c.circle(M + 2, y - 7, 1.4, stroke=0, fill=1)
    y = para(c, rule, M + 12, y, INNER - 12, style(9.5, 14)) - 4

para(c, data["legal"], M, 96, INNER, style(8, 11.5, MUTED))
footer(c, 2)
c.showPage()
c.save()
print(f"wrote {out_path}")
