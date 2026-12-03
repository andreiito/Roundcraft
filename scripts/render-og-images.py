#!/usr/bin/env python3
"""Compose the 1200x630 link-preview image for each pattern.

    python3 scripts/render-og-images.py --slug lighthouse
    python3 scripts/render-og-images.py

Why. og:image points at the pin render, which is 1000x1500 because Pinterest
wants 2:3. Every other link preview is landscape — WhatsApp, Facebook and the
summary_large_image card this site already declares all want about 1.91:1 — so
a portrait pin is centre-cropped and the chart loses its top and bottom. That
is the single image a shared link shows, and today it shows a slice.

What it draws. The chart art on the left in the same hairline-and-radius frame
the pattern page uses, and the name, what it is and the address on the right.
The name is here even though the preview prints og:title beside the image,
because WhatsApp truncates that line in a group thread and the picture is what
survives. Nothing else: the shapes run from 19x53 to 59x38, so the layout has
to hold a sliver and a wide block equally well, and anything more would have to
move per pattern.

Source is <slug>-tapestry-crochet-pattern.png, the flat art with no grid, border or lettering,
which is the only render that can be reframed without showing a seam. English
only, matching the pin copy, for the same reason recorded there: one image
reaches a global audience and the localised wording is already in the meta
tags next to it.
"""

from __future__ import annotations

import argparse
import io
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'public' / 'patterns' / 'assets'
PATTERNS = ROOT / 'src' / 'data' / 'patterns'
FONTS = ROOT / 'node_modules' / '@fontsource-variable'

W, H = 1200, 630

# src/styles/tokens.css
BG = (251, 247, 239)
INK = (36, 28, 21)
INK_SOFT = (87, 70, 54)
INK_FAINT = (133, 112, 88)
LINE = (231, 216, 190)

ART_X, ART_Y, ART_W, ART_H = 78, 80, 440, 470
ART_RADIUS = 24
TEXT_X = 586
TEXT_RIGHT = W - 78

SUBTITLE = 'Free tapestry crochet pattern'
FOOTER = 'getroundcraft.com'


def load_font(family: str, px: int, weight: int) -> ImageFont.FreeTypeFont:
    """A fontsource variable woff2, decompressed in memory for Pillow."""
    path = FONTS / family / 'files' / f'{family}-latin-wght-normal.woff2'
    if not path.exists():
        sys.exit(f'missing font: {path}\nrun npm install first')
    from fontTools.ttLib import TTFont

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


def rounded_art(src: Path) -> Image.Image:
    """The chart art, contained in the art box and corner-rounded like .pd-hero."""
    with Image.open(src) as im:
        art = im.convert('RGB')
    scale = min(ART_W / art.width, ART_H / art.height)
    size = (max(1, round(art.width * scale)), max(1, round(art.height * scale)))
    art = art.resize(size, Image.LANCZOS)

    # Supersampled mask, so the radius does not come out with stepped edges the
    # way a mask drawn straight at this size does.
    ss = 4
    mask = Image.new('L', (size[0] * ss, size[1] * ss), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, size[0] * ss - 1, size[1] * ss - 1), radius=ART_RADIUS * ss, fill=255,
    )
    art.putalpha(mask.resize(size, Image.LANCZOS))
    return art


def wrap(draw: ImageDraw.ImageDraw, text: str, font, max_w: float) -> list[str]:
    lines: list[str] = []
    words = text.split()
    line = ''
    for word in words:
        trial = f'{line} {word}'.strip()
        if draw.textlength(trial, font=font) <= max_w or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def render(slug: str, name: str, check: bool) -> str:
    src = ASSETS / f'{slug}-tapestry-crochet-pattern.png'
    if not src.exists():
        return 'no preview'
    if check:
        return 'ok'

    canvas = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(canvas)

    art = rounded_art(src)
    ax = ART_X + (ART_W - art.width) // 2
    ay = ART_Y + (ART_H - art.height) // 2
    canvas.paste(art, (ax, ay), art)
    # The page gives the chart a hairline; without it a pale pattern dissolves
    # into the ivory ground at preview size.
    draw.rounded_rectangle(
        (ax, ay, ax + art.width - 1, ay + art.height - 1),
        radius=ART_RADIUS, outline=LINE, width=2,
    )

    max_w = TEXT_RIGHT - TEXT_X
    # Longest name in the catalog is "Raccoon With a Knife"; dropping a step at
    # a time keeps a long one on two lines instead of three thin ones.
    for px in (68, 60, 52, 46):
        title_font = load_font('fraunces', px, 600)
        lines = wrap(draw, name, title_font, max_w)
        if len(lines) <= 2:
            break
    sub_font = load_font('hanken-grotesk', 30, 500)
    foot_font = load_font('hanken-grotesk', 26, 600)

    # Centre on what the eye sees, not on the line boxes: the first baseline
    # sits a cap-height below the visual top, so centring the baseline span
    # leaves the block low by half a cap. Measured off the real glyphs rather
    # than a ratio, because Fraunces is set at four sizes here.
    leading = round(px * 1.14)
    cap = -draw.textbbox((0, 0), 'H', font=title_font, anchor='ls')[1]
    drop = draw.textbbox((0, 0), FOOTER, font=foot_font, anchor='ls')[3]
    gap_title_sub, gap_sub_foot = 64, 56

    visual_h = cap + leading * (len(lines) - 1) + gap_title_sub + gap_sub_foot + drop
    y = (H - visual_h) // 2 + cap

    for line in lines:
        draw.text((TEXT_X, y), line, font=title_font, fill=INK, anchor='ls')
        y += leading
    y += gap_title_sub - leading
    draw.text((TEXT_X, y), SUBTITLE, font=sub_font, fill=INK_SOFT, anchor='ls')
    y += gap_sub_foot
    draw.text((TEXT_X, y), FOOTER, font=foot_font, fill=INK_FAINT, anchor='ls')

    canvas.save(ASSETS / f'{slug}-og.png', optimize=True)
    return 'written'


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug')
    ap.add_argument('--check', action='store_true')
    args = ap.parse_args()

    records = {}
    for p in PATTERNS.glob('*.json'):
        d = json.loads(p.read_text())
        records[d['slug']] = d['name']

    targets = [args.slug] if args.slug else sorted(records)
    if args.slug and args.slug not in records:
        sys.exit(f'no such pattern: {args.slug}')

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
