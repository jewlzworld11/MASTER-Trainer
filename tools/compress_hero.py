"""Usage: python3 tools/compress_hero.py in_dir out_dir  (PNG/JPG -> WebP <200 KB, hero 1024 square, scenes 1920 wide).
Files named study-* stay 16:9 (max 1920 wide); everything else is resized to fit 1024x1024. Needs Pillow."""
import sys, os
from PIL import Image
src, dst = sys.argv[1:3]; os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    if not f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')): continue
    im = Image.open(os.path.join(src, f)); im.thumbnail((1920, 1920) if f.startswith('study-') else (1024, 1024))
    base = os.path.splitext(f)[0]; ext = '.jpg' if f.startswith('study-') else '.webp'
    out = os.path.join(dst, base + ext)
    for q in range(90, 30, -5):
        im.convert('RGB' if ext == '.jpg' else 'RGBA').save(out, quality=q, method=6) if ext == '.webp' else im.convert('RGB').save(out, quality=q)
        if os.path.getsize(out) < 200_000 * (2 if ext == '.jpg' else 1): break
    print(out, os.path.getsize(out) // 1024, 'KB')
