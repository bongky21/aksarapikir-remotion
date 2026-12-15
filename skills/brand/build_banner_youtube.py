#!/usr/bin/env python3
"""Build the AksaraPikir YouTube channel banner (2560x1440).

Layout: navy canvas sampled from the Tunas Buku icon corner, emblem on the
left, wordmark + tagline on the right. All critical content sits inside the
YouTube safe area (1546x423 px, centred) so it shows on TV, desktop and mobile.
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

BRAND_DIR = "/home/hatch/workspace/brand"
ICON = f"{BRAND_DIR}/logo-aksara-v2-tunas-icon.png"
OUT = f"{BRAND_DIR}/banner-youtube-aksarapikir.png"

W, H = 2560, 1440
NAVY = (23, 30, 82)
WHITE = (255, 255, 255)
AMBER = (235, 180, 60)

BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

# Safe area: x 507-2053, y 508-932 (centre y = 720)
canvas = Image.new("RGB", (W, H), NAVY)
draw = ImageDraw.Draw(canvas)

# Emblem: paste the icon tile with feathered edges (same technique as lockups)
icon = Image.open(ICON).convert("RGB")
tile = icon.resize((400, 400), Image.LANCZOS)
mask = Image.new("L", (400, 400), 0)
md = ImageDraw.Draw(mask)
md.rectangle([24, 24, 376, 376], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(16))
canvas.paste(tile, (560, 520), mask)

# Wordmark: fit inside safe area, right of the emblem
word = "AKSARA PIKIR"
size = 130
while size > 40:
    f = ImageFont.truetype(BOLD, size)
    if draw.textlength(word, font=f) <= 960:
        break
    size -= 5
word_font = ImageFont.truetype(BOLD, size)
wy = 640
draw.text((1020, wy), word, font=word_font, fill=WHITE)

# Tagline: letter-spaced amber capitals under the wordmark
tag = "BUKU \u2022 PIKIR \u2022 CERITA"
tag_font = ImageFont.truetype(REG, 44)
spacing = 10
x = 1024
ty = 800
for ch in tag:
    draw.text((x, ty), ch, font=tag_font, fill=AMBER)
    x += draw.textlength(ch, font=tag_font) + spacing

canvas.save(OUT, "PNG")
print("saved", OUT, canvas.size)
