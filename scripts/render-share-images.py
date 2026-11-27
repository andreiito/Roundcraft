#!/usr/bin/env python3
"""Stamp the catalog URL onto each pattern's pin image, for sharing to Instagram.

    python3 scripts/render-share-images.py
    python3 scripts/render-share-images.py --slug lighthouse
    python3 scripts/render-share-images.py --check

Why this exists. The share rail on a pattern page hands the native sheet a
file when one is available. WhatsApp and Telegram carry the URL alongside the
image, so for them the picture alone is enough — but Instagram feed and stories
drop everything except the image. Without the address written into the pixels,
a reposted chart leads nowhere.

Why it is not the Studio's `social-*`. Tapestry Studio already renders that
variant: `PinChannel = 'social'` in src/core/pinImage.ts redraws the brand chip
two lines tall and sets PATTERNS_URL_SHORT as the second line. Running it means
Vite plus headless Chrome per pattern, and it re-emits the PDFs and the pin
images in the same pass — files people have already downloaded. That is a real
drift risk for a derivative asset, so this script composites over the published
`pin-overlay` instead and writes to a different name. If the Studio's `social-*`
are ever published, they are the better asset and this one should give way.

The output is `<slug>-share.png`, same 1000x1500 as the source. Only patterns
with a published `pin-overlay` get one: `pin-photo` carries its title across the
bottom of the frame, so there is no quiet band to write into, and a stamp there
would land on the lettering. Three patterns are in that state today and simply
have no share image; the rail falls back to sharing text and a link, which is
what it does on a browser without file support anyway.
"""

from __future__ import annotations

import argparse
import io
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'public' / 'patterns' / 'assets'
PATTERNS = ROOT / 'src' / 'data' / 'patterns'

# Mirror of PATTERNS_URL_SHORT in tapestry-studio/src/core/brand.ts. The short
# form is deliberate: someone retyping it from a screenshot gets to the catalog,
# and every pattern is one tap from there. A full per-pattern path is longer
# than anyone will copy by eye.
URL_TEXT = 'getroundcraft.com/patterns'

# --ink-faint from src/styles/tokens.css, the same warm brown the pin templates
# already use for their secondary line.
INK_FAINT = (133, 112, 88)

FONT_WOFF2 = (
    ROOT / 'node_modules' / '@fontsource-variable' / 'hanken-grotesk'
    / 'files' / 'hanken-grotesk-latin-wght-normal.woff2'
)

SIZE = (1000, 1500)
# The quiet band under the brand chip. Measured off the published overlays: the
# chip bottoms out near y=1340 and nothing is drawn below it.
BASELINE_Y = 1412
FONT_PX = 34
TRACKING = 1.4


def load_font() -> ImageFont.FreeTypeFont:
    """Hanken Grotesk, the site's own sans, decompressed from its woff2.

    Pillow cannot read woff2, and fontsource ships nothing else, so fontTools
    converts it in memory rather than leaving a duplicate ttf in the repo.
    """
    if not FONT_WOFF2.exists():
        sys.exit(f'missing font: {FONT_WOFF2}\nrun npm install first')
    try:
        from fontTools.ttLib import TTFont
    except ImportError:
        sys.exit('needs fonttools and brotli: python3 -m pip install fonttools brotli')

    buf = io.BytesIO()
    tt = TTFont(str(FONT_WOFF2))
    tt.flavor = None
    tt.save(buf)
    buf.seek(0)
    font = ImageFont.truetype(buf, FONT_PX)
    try:
        # Semibold: heavy enough to hold at the size Instagram shows a feed
        # post, light enough not to compete with the chip above it.
        font.set_variation_by_axes([600])
    except Exception:
        pass  # a static build of the face is fine, just one weight
    return font


def draw_tracked(draw: ImageDraw.ImageDraw, text: str, font, cx: int, y: int, fill) -> None:
    """Centred text with letter-spacing, which Pillow has no native option for."""
    widths = [draw.textlength(ch, font=font) for ch in text]
    total = sum(widths) + TRACKING * (len(text) - 1)
    x = cx - total / 2
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill, anchor='ls')
        x += w + TRACKING


def band_is_clear(im: Image.Image) -> bool:
    """True when the strip we are about to write into is still background.

    Guards against a future template that puts something down there: better to
    skip a pattern than to stamp the URL on top of artwork.

    Tolerant rather than absolute, because the cream ground carries a faint
    50px grid at (235, 229, 222). Demanding every sample be pure background
    rejected a pattern over two pixels of that rule. Artwork covers a far
    larger share of the band than a hairline ever will, so a small budget
    separates the two cleanly.
    """
    px = im.convert('RGB').load()
    top, bottom = BASELINE_Y - FONT_PX - 8, BASELINE_Y + 18
    total = marks = 0
    for y in range(top, min(bottom, im.size[1]), 3):
        for x in range(120, im.size[0] - 120, 6):
            r, g, b = px[x, y]
            total += 1
            if not (r > 225 and g > 218 and b > 205):
                marks += 1
    return total > 0 and marks / total < 0.02


def slugs() -> list[str]:
    return sorted(json.loads(p.read_text())['slug'] for p in PATTERNS.glob('*.json'))


def render(slug: str, font, check: bool) -> str:
    src = ASSETS / f'{slug}-pin-overlay.png'
    if not src.exists():
        return 'no pin-overlay'

    with Image.open(src) as im:
        if im.size != SIZE:
            return f'unexpected size {im.size}'
        im = im.convert('RGB')
        if not band_is_clear(im):
            return 'band not clear, skipped'
        if check:
            return 'ok'
        draw = ImageDraw.Draw(im)
        draw_tracked(draw, URL_TEXT, font, im.size[0] // 2, BASELINE_Y, INK_FAINT)
        im.save(ASSETS / f'{slug}-share.png', optimize=True)
    return 'written'


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug', help='render one pattern instead of all')
    ap.add_argument('--check', action='store_true', help='report without writing')
    args = ap.parse_args()

    targets = [args.slug] if args.slug else slugs()
    if args.slug and not (PATTERNS / f'{args.slug}.json').exists():
        sys.exit(f'no such pattern: {args.slug}')

    font = load_font()
    tally: dict[str, int] = {}
    for slug in targets:
        result = render(slug, font, args.check)
        tally[result] = tally.get(result, 0) + 1
        if result not in ('written', 'ok'):
            print(f'  {slug:26} {result}')
    print()
    for k, v in sorted(tally.items(), key=lambda kv: -kv[1]):
        print(f'  {v:>3}  {k}')


if __name__ == '__main__':
    main()
