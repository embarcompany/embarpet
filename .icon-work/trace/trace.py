"""Trace the 2x2 pet sheet into filled SVG paths fitted to the 24 grid (live area 2..22).
The head outline is thickened a lot (to match the site's icon weight); the face details
(eyes, nose, mouth) only a little, so they stay separate."""
import sys, json
import numpy as np, potrace
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
GROW_LINE = float(sys.argv[3]) if len(sys.argv) > 3 else 9
GROW_FACE = float(sys.argv[4]) if len(sys.argv) > 4 else 3
im = Image.open(src).convert('L')
im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
ink = im.point(lambda v: 255 if v < 128 else 0)
def grown(g): return np.array(ink.filter(ImageFilter.GaussianBlur(g * 2))) > 30 if g else np.array(ink) > 127
A_line, A_face = grown(GROW_LINE), grown(GROW_FACE)
H, W = A_line.shape; h2, w2 = H // 2, W // 2
cut = lambda a: [a[:h2, :w2], a[:h2, w2:], a[h2:, :w2], a[h2:, w2:]]
names = [('dog', 'Cachorro'), ('cat', 'Gato'), ('bird', 'Pássaro'), ('rabbit', 'Coelho')]
fmt = lambda v: (f"{v:.2f}").rstrip('0').rstrip('.')
def curves(q):
    out = []
    for c in potrace.Bitmap(~q).trace(turdsize=20, alphamax=1.1, opticurve=True, opttolerance=0.2):
        pts = [(c.start_point.x, c.start_point.y)] + [(s.end_point.x, s.end_point.y) for s in c.segments]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        out.append(((max(xs) - min(xs)) * (max(ys) - min(ys)), c))
    return out
res = {}
for (key, label), ql, qf in zip(names, cut(A_line), cut(A_face)):
    ys, xs = np.nonzero(ql)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    s = 20 / max(x1 - x0, y1 - y0)
    ox = 12 - (x0 + x1) / 2 * s; oy = 12 - (y0 + y1) / 2 * s
    T = lambda p: f"{fmt(p[0] * s + ox)} {fmt(p[1] * s + oy)}"
    big = 0.08 * (x1 - x0) * (y1 - y0)              # outline and its inner edge are the big curves
    keep = [c for a, c in curves(ql) if a >= big] + [c for a, c in curves(qf) if a < big]
    d = ''
    for c in keep:
        d += 'M' + T((c.start_point.x, c.start_point.y))
        for seg in c.segments:
            if seg.is_corner:
                d += 'L' + T((seg.c.x, seg.c.y)) + 'L' + T((seg.end_point.x, seg.end_point.y))
            else:
                d += 'C' + T((seg.c1.x, seg.c1.y)) + ' ' + T((seg.c2.x, seg.c2.y)) + ' ' + T((seg.end_point.x, seg.end_point.y))
        d += 'z'
    res[key] = dict(label=label, d=d)
    print(key, len(keep), 'curves')
json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
