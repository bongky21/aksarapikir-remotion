#!/usr/bin/env python3
"""Build 3 AksaraPikir v2 logo options (icon + full lockup each).
Background navy is sampled from each icon's own corner pixel so the paste
is seamless, since the generated icons may not share one exact navy.
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = "/home/hatch/workspace/brand"
YELLOW = (255, 212, 0)
WHITE = (255, 255, 255)
TAG = (198, 210, 226)
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

ICONS = {
    "lampu": "/home/hatch/workspace/brand/media-generation-logo-aksara-v2-lampu-0-7ec8e446-0e73-48f6-815b-ca33c5987fab.webp",
    "monogram": "/home/hatch/workspace/brand/media-generation-logo-aksara-v2-monogram-0-edb60873-4a97-4bde-8dbd-2843026477d6.webp",
    "tunas": "/home/hatch/workspace/brand/media-generation-logo-aksara-v2-tunas-0-e3c90de3-5e93-4630-baf0-4da542049a26.webp",
}

for name, path in ICONS.items():
    icon = Image.open(path).convert("RGB")
    navy = icon.getpixel((0, 0))

    # 1. Icon-only, 1024x1024 PNG (profile picture version)
    icon.resize((1024, 1024), Image.LANCZOS).save(f"{OUT}/logo-aksara-v2-{name}-icon.png")

    # 2. Full stacked lockup, 1080x1080.
    # The icon background is a radial gradient, so a hard paste shows a seam.
    # Feather the tile edges (~30px soft alpha falloff) so the gradient melts
    # into the flat navy canvas instead of ending in a visible rectangle.
    S = 1080
    canvas = Image.new("RGB", (S, S), navy)
    d = ImageDraw.Draw(canvas)
    ic = icon.resize((620, 620), Image.LANCZOS)
    mask = Image.new("L", (620, 620), 0)
    ImageDraw.Draw(mask).rectangle((30, 30, 590, 590), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(18))
    canvas.paste(ic, ((S - 620) // 2, 60), mask)

    size = 96
    while size > 48:
        f = ImageFont.truetype(BOLD, size)
        w1 = d.textlength("AKSARA ", font=f)
        w2 = d.textlength("PIKIR", font=f)
        if w1 + w2 <= 960:
            break
        size -= 4
    x = (S - (w1 + w2)) // 2
    y = 730
    d.text((x, y), "AKSARA ", font=f, fill=WHITE)
    d.text((x + w1, y), "PIKIR", font=f, fill=YELLOW)

    tf = ImageFont.truetype(BOLD, 38)
    tag = "BUKU \u2022 PIKIR \u2022 CERITA"
    tw = d.textlength(tag, font=tf)
    d.text(((S - tw) / 2, 870), tag, font=tf, fill=TAG)

    canvas.save(f"{OUT}/logo-aksara-v2-{name}-lengkap.png")
    print(f"saved {name}")
