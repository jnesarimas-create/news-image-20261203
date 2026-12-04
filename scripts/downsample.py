#!/usr/bin/env python3
"""Lanczos downsample for the news-image renderer (build-time only).

Usage: downsample.py <in-2048.png> <out-1024.png> <preview-300.png>
Reads the 2048x2048 Chromium screenshot, writes the 1024x1024 entry
image and a 300x300 legibility preview. PIL's PNG encoder is
deterministic for identical input, so two runs produce identical bytes.
"""
import hashlib
import sys

from PIL import Image


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        h.update(f.read())
    return h.hexdigest()


def main():
    src, dst, preview = sys.argv[1], sys.argv[2], sys.argv[3]
    im = Image.open(src).convert('RGB')
    if im.size != (2048, 2048):
        raise SystemExit(f'expected 2048x2048, got {im.size}')
    im.resize((1024, 1024), Image.LANCZOS).save(dst, optimize=True)
    im.resize((300, 300), Image.LANCZOS).save(preview, optimize=True)
    print(f'{dst}: {im.size[0]}x{im.size[1]}')
    print(f'sha256: {sha256(dst)}')


if __name__ == '__main__':
    main()
