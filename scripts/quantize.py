#!/usr/bin/env python3
"""256-colour quantization for the news-image renderer (build-time only).

Usage: quantize.py <png>
Rewrites the PNG in place with a 256-colour adaptive palette
(MEDIANCUT + Floyd-Steinberg dithering). The quantize is
deterministic for identical input, so two renders produce identical
bytes and verify.mjs's determinism gate still passes — that is why
quantization lives INSIDE render.mjs (after the oxipng step) rather
than as a post-hoc step. The broadsheet is a flat-colour editorial
graphic (well under 256 distinct colours in practice), so the visual
loss is negligible; the file shrinks ~30-45% because the palette +
indexed pixels compress far better than 24-bit RGB.

REV 14 — LOCKED semantic palette (Gemini Rev 13 re-audit HOLD 03:44:
Pillow's plain MEDIANCUT evicted CULTURE purple #7E3E6E — it covers
only ~300 of 1,048,576 pixels (Pin 29, Brief 29's badge, the CULTURE
legend square), so the median cut merged it into muddy grey #5F5850
and Pin 29 / Brief 29 / the legend square all turned grey. The fix:
the palette is built as LOCKED semantic colours FIRST (every beat
colour + tint, verification green/slate, UI accents, masthead/footer
tones) and the remaining slots are the most-populous MEDIANCUT
entries, skipping near-duplicates of a locked colour. A pixel that
was exactly a locked colour therefore maps to that colour exactly
(distance 0 beats every other entry). After saving, the script
ASSERTS every locked colour is in the palette and that the purple
survives as real pixels — a failure is loud (non-zero exit) so a
bad quantize can never ship silently.
"""
import sys

from PIL import Image

# Semantic colours that must survive quantization exactly. These are
# the beat colours + tints (render.mjs BEATS), the verification
# green/slate (icons.mjs VCONF/VREP), the masthead/footer/UI accents
# and the flat scene tones. Small-area colours (Culture purple is
# ~300px) are the ones MEDIANCUT evicts; big flat areas would survive
# anyway, but locking them costs nothing (232 slots stay adaptive).
LOCKED = [
    (0x7E, 0x3E, 0x6E),  # Culture purple — the Rev 13 eviction victim
    (0xF0, 0xDF, 0xEB),  # Culture tint
    (0x9E, 0x3D, 0x00),  # Conflict rust
    (0xF7, 0xE8, 0xDC),  # Conflict tint
    (0x1B, 0x3B, 0x6F),  # Politics navy
    (0xDC, 0xEB, 0xF3),  # Politics tint
    (0x1E, 0x6B, 0x45),  # Economy green / CONFIRMED
    (0xD8, 0xED, 0xE4),  # Economy tint
    (0x6B, 0x4A, 0x1F),  # Disaster brown
    (0xEF, 0xE6, 0xD2),  # Disaster tint / parliament cream
    (0x0D, 0x73, 0x77),  # Science teal
    (0xDD, 0xE8, 0xF5),  # Science tint
    (0x33, 0x41, 0x55),  # REPORTED slate
    (0x12, 0x26, 0x3A),  # dark navy (masthead / wire / heroes)
    (0xB8, 0x29, 0x2F),  # crimson
    (0xF5, 0xA6, 0x23),  # orange (DATE CHECK)
    (0xE8, 0x59, 0x0C),  # bright orange (sun / flame)
    (0xF6, 0xF2, 0xE9),  # cream base
    (0xFF, 0xFF, 0xFF),  # white
    (0x0E, 0x1B, 0x29),  # deep sea
    (0x1B, 0x2A, 0x3A),  # tanker sky
    (0x23, 0x2E, 0x3D),  # mall sky
    (0xD8, 0xCF, 0xC0),  # warm grey
    (0x94, 0xA3, 0xB8),  # steel grey
    (0x7C, 0x8D, 0xA6),  # hull grey
    (0x7F, 0xA6, 0xC9),  # wave blue
    (0xDC, 0xE9, 0xF2),  # ocean
    (0xDF, 0xD3, 0xB2),  # land
    (0x9A, 0x8C, 0x62),  # land stroke
    (0xD9, 0xCF, 0xBB),  # rule
    (0x14, 0x18, 0x1F),  # ink
    (0x2A, 0x2F, 0x38),  # detail ink
    (0xF7, 0xE8, 0xDC),  # warming cream (dup of Conflict tint — deduped below)
    (0x1E, 0x4D, 0x2B),  # train green
    (0x3A, 0x2E, 0x22),  # storm brown
    (0x0D, 0x5C, 0x60),  # globe teal
    (0x2E, 0x6B, 0x45),  # ballot hill
    (0xA9, 0xCB, 0xB6),  # bitcoin ground
    (0xE0, 0xC9, 0xA6),  # missile ground
    (0xCB, 0xD5, 0xE1),  # mall glass
    (0x47, 0x55, 0x69),  # mall window
    (0xE3, 0xD3, 0xBE),  # warming ground
    (0xBF, 0xD9, 0xE8),  # ballot sky
    (0x5B, 0x66, 0x72),  # smoke grey
    (0x8A, 0x94, 0xA3),  # smoke light
]


def _dist2(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2


def locked_palette(im):
    """256-entry palette: LOCKED colours first, then the most-populous
    MEDIANCUT entries, skipping near-duplicates of a locked colour."""
    # Dedupe LOCKED (a few entries repeat, e.g. warming cream).
    locked = []
    for c in LOCKED:
        if c not in locked:
            locked.append(c)
    # First pass: plain MEDIANCUT palette + population, most-used first.
    q = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT,
                    dither=Image.Dither.NONE)
    pal = q.getpalette()
    counts = sorted(q.getcolors(1 << 24), reverse=True)
    entries = [(pal[i * 3], pal[i * 3 + 1], pal[i * 3 + 2]) for _, i in counts]
    out = list(locked)
    for c in entries:
        if len(out) >= 256:
            break
        # Skip entries within 24 (Euclidean) of a locked colour: they
        # are the muddy neighbours that would otherwise crowd the
        # locked colour's bucket.
        if any(_dist2(c, l) < 24 * 24 for l in locked):
            continue
        out.append(c)
    while len(out) < 256:
        out.append((0, 0, 0))
    return out[:256]


def main():
    path = sys.argv[1]
    im = Image.open(path).convert('RGB')
    pal = locked_palette(im)
    pal_img = Image.new('P', (1, 1))
    pal_img.putpalette([v for c in pal for v in c])
    q = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT,
                    dither=Image.Dither.FLOYDSTEINBERG, palette=pal_img)
    q.save(path, optimize=True)
    # Self-check (loud): every locked colour must be in the palette,
    # and Culture purple must survive as real pixels.
    saved = Image.open(path)
    assert saved.mode == 'P', f'{path}: expected palette mode, got {saved.mode}'
    spal = saved.getpalette()
    have = {(spal[i * 3], spal[i * 3 + 1], spal[i * 3 + 2]) for i in range(256)}
    missing = [c for c in dict.fromkeys(LOCKED) if c not in have]
    if missing:
        raise SystemExit(f'{path}: locked colours missing from palette: '
                         + ', '.join('#%02X%02X%02X' % c for c in missing))
    rgb = saved.convert('RGB')
    purple = (0x7E, 0x3E, 0x6E)
    n = sum(1 for px in rgb.getdata() if px == purple)
    if n == 0:
        raise SystemExit(f'{path}: Culture purple #7E3E6E has 0 pixels after quantize')
    print(f'{path}: quantized to 256 colours (locked palette, '
          f'{len(dict.fromkeys(LOCKED))} locked, purple pixels: {n})')


if __name__ == '__main__':
    main()
