"""Génère les icônes du site depuis public/logopng.png (logo maître). Lancer: python scripts/generate-icons.py
Sorties: favicon-32.png, icon-192.png, icon-512.png, apple-touch-icon.png, favicon.ico. Aucun bloc gAMA/iCCP (sRGB pur)."""
from pathlib import Path
from PIL import Image

pub = Path(__file__).resolve().parent.parent / "public"
logo = Image.open(pub / "logopng.png").convert("RGBA")
logo = logo.crop(logo.getchannel("A").getbbox() or (0, 0, *logo.size))

def square(size, bg=None, pad=0.12):
    canvas = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
    inner = int(size * (1 - 2 * pad))
    scale = inner / max(logo.size)
    img = logo.resize((max(1, round(logo.width * scale)), max(1, round(logo.height * scale))), Image.LANCZOS)
    canvas.alpha_composite(img, ((size - img.width) // 2, (size - img.height) // 2))
    return canvas

square(32, pad=0.04).save(pub / "favicon-32.png", optimize=True)
square(192, pad=0.1).save(pub / "icon-192.png", optimize=True)
square(512, pad=0.1).save(pub / "icon-512.png", optimize=True)
square(180, bg=(250, 250, 250, 255), pad=0.16).convert("RGB").save(pub / "apple-touch-icon.png", optimize=True)
square(48, pad=0.04).save(pub / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
