"""Generate favicon set and Open Graph image from approved Ourion emblem/logo."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
ASSETS = PUBLIC / "assets"
ASSETS.mkdir(exist_ok=True)

emblem = Image.open(ASSETS / "ourion-emblem.png").convert("RGBA")
bbox = emblem.getbbox()
cropped = emblem.crop(bbox)


def make_square_icon(src: Image.Image, size: int, pad_ratio: float = 0.12) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inner = int(size * (1 - 2 * pad_ratio))
    ratio = min(inner / src.width, inner / src.height)
    nw = max(1, int(src.width * ratio))
    nh = max(1, int(src.height * ratio))
    resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (size - nw) // 2
    y = (size - nh) // 2
    canvas.paste(resized, (x, y), resized)
    return canvas


# Browser / PWA icons
public_icons = {
    "favicon-16x16.png": 16,
    "favicon-32x32.png": 32,
    "apple-touch-icon.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
}
for name, sz in public_icons.items():
    pad = 0.08 if sz <= 32 else 0.10
    icon = make_square_icon(cropped, sz, pad_ratio=pad)
    out = PUBLIC / name
    icon.save(out, "PNG", optimize=True)
    print("wrote", out)

# Legacy path referenced in older HTML
make_square_icon(cropped, 64, 0.1).save(ASSETS / "ourion-favicon.png", "PNG", optimize=True)
print("wrote", ASSETS / "ourion-favicon.png")

# Multi-size ICO
ico_images = [make_square_icon(cropped, s, 0.08) for s in (16, 32, 48)]
ico_images[0].save(
    PUBLIC / "favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48)],
    append_images=ico_images[1:],
)
print("wrote favicon.ico")

# Simple SVG mark (geometry approximation of emblem halves)
(PUBLIC / "favicon.svg").write_text(
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Ourion">
  <path fill="#F0F0F0" d="M28.5 8.5 12 18.5v27l16.5 10V45L18.5 39.2V24.8L28.5 19Z"/>
  <path fill="#1070F0" d="M35.5 8.5 52 18.5v27l-16.5 10V45l10-5.8V24.8L35.5 19Z"/>
</svg>
""",
    encoding="utf-8",
)
print("wrote favicon.svg")

# Tab-size preview for visual QA
preview = make_square_icon(cropped, 16, 0.06).resize((128, 128), Image.Resampling.NEAREST)
preview.save(ASSETS / "_favicon-preview-16.png")
print("wrote favicon preview")


def load_font(size: int) -> ImageFont.ImageFont:
    candidates = [
        Path(r"C:\Windows\Fonts\arialbd.ttf"),
        Path(r"C:\Windows\Fonts\segoeuib.ttf"),
        Path(r"C:\Windows\Fonts\calibrib.ttf"),
        Path(r"C:\Windows\Fonts\arial.ttf"),
    ]
    for path in candidates:
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


# Open Graph 1200×630
W, H = 1200, 630
og = Image.new("RGBA", (W, H), (10, 11, 16, 255))
draw = ImageDraw.Draw(og)

for x in range(0, W, 48):
    draw.line([(x, 0), (x, H)], fill=(24, 36, 56, 255))
for y in range(0, H, 48):
    draw.line([(0, y), (W, y)], fill=(24, 36, 56, 255))

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse([180, -140, 1020, 440], fill=(43, 140, 238, 48))
og = Image.alpha_composite(og, glow)
draw = ImageDraw.Draw(og)

logo = Image.open(ASSETS / "ourion-logo-horizontal.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
lw = 420
lh = int(logo.height * (lw / logo.width))
logo = logo.resize((lw, lh), Image.Resampling.LANCZOS)
og.paste(logo, (80, 90), logo)

draw.rectangle([80, 280, 200, 286], fill=(43, 140, 238, 255))
draw.text((80, 320), "MAKE BUSINESS FLOW.", fill=(255, 255, 255, 255), font=load_font(58))
draw.text(
    (80, 410),
    "Connected operations. Less friction. Better decisions.",
    fill=(200, 204, 214, 255),
    font=load_font(26),
)
draw.text((80, H - 70), "ourion.co.uk", fill=(139, 146, 163, 255), font=load_font(20))

og_path = ASSETS / "ourion-og-image.png"
og.convert("RGB").save(og_path, "PNG", optimize=True)
print("wrote", og_path, "1200x630")
print("DONE")
