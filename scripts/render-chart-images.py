#!/usr/bin/env python3
"""Render the gridded chart image for each pattern.

    python3 scripts/render-chart-images.py
    python3 scripts/render-chart-images.py --slug sunflower
    python3 scripts/render-chart-images.py --check

Why this exists. Search Console, 2026-12-03: Google Images carried 137
impressions and zero clicks at an average position of 66, and part of what it
was being asked for was a grid — "diagramas patrones tapestry crochet gratis",
"crochet tapestry grid". The site had nothing gridded to show. `-tapestry-
crochet-pattern.png` is flat art with no rules, and the only render that does
have them is `-pin-chart.png`, a Pinterest pin with a FREE PATTERN badge sitting
across the middle of the chart.

What it deliberately leaves out. No row or column numbers, no symbol legend, no
stitch counts. Not to protect the pattern — the page publishes the whole thing,
the yarn table and every row's runs, in text — but because the image has to earn
the click. Nobody works a 47x47 grid with no numbering and no legend; they take
the PDF, and the PDF is on the page. An image that is sufficient on its own gets
read in Google's lightbox and the visit never happens.

Source is the published <slug>.rcpattern, which is base64 JSON carrying the full
cell grid. Reading it means this script cannot drift from what people download,
and it avoids a Tapestry Studio run, which would re-emit the PDFs and pin images
in the same pass — files people already have. Same reasoning as
render-share-images.py.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'public' / 'patterns' / 'assets'
PATTERNS = ROOT / 'src' / 'data' / 'patterns'
FONTS = ROOT / 'node_modules' / '@fontsource-variable'

# src/styles/tokens.css
BG = (251, 247, 239)
INK = (36, 28, 21)
INK_FAINT = (133, 112, 88)
LINE = (231, 216, 190)

# The rule between cells. Not --line: that is a warm cream, and against a pale
# cell like #DCE6E8 it disappears, which is exactly the case this image exists
# to serve. A neutral mid grey holds against both the palest and the darkest
# yarn in the catalog.
GRID = (168, 156, 140)

GRID_MAX = 1000         # longest side of the grid itself
PAD = 64                # cream margin around the grid
# A 19x53 chart is legitimately tall and thin, but at its natural width the
# canvas came out 432px across — small for image search, and with the address
# running wall to wall. The grid keeps its proportions and the cream widens.
MIN_W = 700
TITLE_GAP = 44          # baseline of the title to the top of the grid
URL_GAP = 56            # bottom of the grid to the baseline of the address
URL_TEXT = 'getroundcraft.com/patterns'
TRACKING = 1.4


def load_font(family: str, px: int, weight: int) -> ImageFont.FreeTypeFont:
    """A fontsource variable woff2, decompressed in memory for Pillow."""
    path = FONTS / family / 'files' / f'{family}-latin-wght-normal.woff2'
    if not path.exists():
        sys.exit(f'missing font: {path}\nrun npm install first')
    try:
        from fontTools.ttLib import TTFont
    except ImportError:
        sys.exit('needs fonttools and brotli: python3 -m pip install fonttools brotli')

    buf = io.BytesIO()
    tt = TTFont(str(path))
    tt.flavor = None
    tt.save(buf)
    buf.seek(0)
    font = ImageFont.truetype(buf, px)
    try:
        axes = [a.axisTag for a in TTFont(str(path))['fvar'].axes]
        font.set_variation_by_axes([weight if tag == 'wght' else 0 for tag in axes])
    except Exception:
        pass  # a static face still renders, just at one weight
    return font


def read_grid(slug: str) -> tuple[int, int, list[str]]:
    """width, height and the cell grid of the published .rcpattern, top row first.

    The envelope is base64 JSON {v, p, s}; `p` is itself a JSON string, and `s`
    is the signature, which is none of this script's business.

    Row 0 of the payload is the first row worked, which is the BOTTOM of the
    finished piece, so the rows come back reversed. Taking them in payload order
    renders the chart upside down, and a symmetrical subject hides it: of the 46
    patterns here, three read identically either way. renderChartPng in
    scripts/lib/pattern.mjs says this already; the first version of this script
    was written without reading it.
    """
    src = ASSETS / f'{slug}.rcpattern'
    payload = json.loads(json.loads(base64.b64decode(src.read_text()))['p'])
    cells = payload['cells'].split(',')
    w, h = int(payload['width']), int(payload['height'])
    if len(cells) != w * h:
        raise ValueError(f'{len(cells)} cells for a {w}x{h} grid')
    return w, h, [c for r in reversed(range(h)) for c in cells[r * w:(r + 1) * w]]


def draw_tracked(draw: ImageDraw.ImageDraw, text: str, font, cx: float, y: int, fill) -> None:
    """Centred text with letter-spacing, which Pillow has no native option for."""
    widths = [draw.textlength(ch, font=font) for ch in text]
    total = sum(widths) + TRACKING * (len(text) - 1)
    x = cx - total / 2
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill, anchor='ls')
        x += w + TRACKING


def render(slug: str, name: str, check: bool) -> str:
    if not (ASSETS / f'{slug}.rcpattern').exists():
        return 'no rcpattern'
    try:
        w, h, cells = read_grid(slug)
    except Exception as e:
        return f'unreadable: {e}'
    if check:
        return 'ok'

    # One cell is a whole number of pixels, so every rule lands on a pixel
    # boundary and the grid does not shimmer where a fractional cell rounds.
    cell = max(6, GRID_MAX // max(w, h))
    gw, gh = w * cell, h * cell

    title_font = load_font('fraunces', 46, 600)
    url_font = load_font('hanken-grotesk', 26, 600)

    dummy = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    cap = -dummy.textbbox((0, 0), 'H', font=title_font, anchor='ls')[1]
    drop = dummy.textbbox((0, 0), URL_TEXT, font=url_font, anchor='ls')[3]

    W = max(gw + PAD * 2, MIN_W)
    H = PAD + cap + TITLE_GAP + gh + URL_GAP + drop + PAD
    canvas = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(canvas)

    title_y = PAD + cap
    draw.text((W / 2, title_y), name, font=title_font, fill=INK, anchor='ms')

    gx, gy = (W - gw) // 2, title_y + TITLE_GAP

    # The rules are the gaps: lay the grid colour down once, then inset every
    # cell by a pixel. Drawing lines over the cells instead leaves the outer
    # edge a pixel thinner than the inner ones.
    draw.rectangle((gx, gy, gx + gw, gy + gh), fill=GRID)
    for i, hexcolor in enumerate(cells):
        cx0 = gx + (i % w) * cell
        cy0 = gy + (i // w) * cell
        draw.rectangle((cx0 + 1, cy0 + 1, cx0 + cell - 1, cy0 + cell - 1), fill=hexcolor)

    # The page gives the chart a hairline; without it a pale pattern dissolves
    # into the ivory ground at thumbnail size.
    draw.rectangle((gx, gy, gx + gw, gy + gh), outline=LINE, width=1)

    draw_tracked(draw, URL_TEXT, url_font, W / 2, gy + gh + URL_GAP + drop, INK_FAINT)

    canvas.save(ASSETS / f'{slug}-chart.png', optimize=True)
    return 'written'


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug', help='render one pattern instead of all')
    ap.add_argument('--check', action='store_true', help='report without writing')
    args = ap.parse_args()

    records = {}
    for p in PATTERNS.glob('*.json'):
        d = json.loads(p.read_text())
        records[d['slug']] = d['name']

    if args.slug and args.slug not in records:
        sys.exit(f'no such pattern: {args.slug}')
    targets = [args.slug] if args.slug else sorted(records)

    tally: dict[str, int] = {}
    for slug in targets:
        result = render(slug, records[slug], args.check)
        tally[result] = tally.get(result, 0) + 1
        if result not in ('written', 'ok'):
            print(f'  {slug:26} {result}')
    print()
    for k, v in sorted(tally.items(), key=lambda kv: -kv[1]):
        print(f'  {v:>3}  {k}')


if __name__ == '__main__':
    main()
