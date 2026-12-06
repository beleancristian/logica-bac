# Pregateste ilustratiile Codex pentru site: PNG -> WEBP (1536x1024, calitate 82)
# si poza de previzualizare previzualizare.jpg (1200x630) decupata din coperta.
# Rulare: python -X utf8 scripturi/prep_imagini.py   (PNG-urile originale raman in imagini/originale/)
import os, shutil
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(root, "imagini")
ORIG = os.path.join(D, "originale")
os.makedirs(ORIG, exist_ok=True)
for fn in sorted(os.listdir(D)):
    if not fn.lower().endswith(".png"):
        continue
    src = os.path.join(D, fn)
    im = Image.open(src).convert("RGB")
    if im.size != (1536, 1024):
        im = im.resize((1536, 1024), Image.LANCZOS)
    out = os.path.join(D, fn[:-4] + ".webp")
    im.save(out, "WEBP", quality=82, method=6)
    shutil.move(src, os.path.join(ORIG, fn))
    print(fn, "->", os.path.basename(out), os.path.getsize(out) // 1024, "KB")
cov = os.path.join(D, "coperta.webp")
if os.path.exists(cov):
    im = Image.open(cov).convert("RGB")
    w, h = im.size
    th = int(w * 630 / 1200)
    top = (h - th) // 2
    im.crop((0, top, w, top + th)).resize((1200, 630), Image.LANCZOS).save(os.path.join(D, "previzualizare.jpg"), "JPEG", quality=85)
    print("previzualizare.jpg 1200x630")
