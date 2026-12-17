import sys, math; sys.path.insert(0, '.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth, f

def rpoly(pts, r):
    """closed polygon with every corner softened by a Q curve; r = cut length per vertex (number or list)"""
    n = len(pts); rs = r if isinstance(r, (list, tuple)) else [r]*n
    segs = []
    for i in range(n):
        P, V, N = pts[i-1], pts[i], pts[(i+1) % n]
        def toward(a, b, d):
            dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy); d = min(d, L*0.45)
            return (a[0]+dx/L*d, a[1]+dy/L*d)
        segs.append((toward(V, P, rs[i]), V, toward(V, N, rs[i])))
    d = f"M{f(segs[0][2][0])} {f(segs[0][2][1])}"
    for i in list(range(1, n)) + [0]:
        A, V, B = segs[i]
        d += f"L{f(A[0])} {f(A[1])}Q{f(V[0])} {f(V[1])} {f(B[0])} {f(B[1])}"
    return d + "Z"

def star_pts(cx, cy, R, r, k, rot=-90):
    out = []
    for i in range(2*k):
        a = math.radians(rot + i*180/k); rad = R if i % 2 == 0 else r
        out.append((cx + rad*math.cos(a), cy + rad*math.sin(a)))
    return out

def star(cx, cy, R, r, k, rt, ri, rot=-90):
    return rpoly(star_pts(cx, cy, R, r, k, rot), [rt, ri]*k)

CHECK = so([(8.5, 11.9), (10.9, 14.3), (15.5, 9.7)], 2.3)  # same as shield-check

# ribbon tail (left), mirrored for the right
TL = [(7.5, 16.3), (11.3, 17.5), (10, 21.6), (8.5, 20.2), (6.3, 21)]
TR = [(24-x, y) for x, y in TL][::-1]

ICONS = {
  'alert-triangle': dict(label='Atenção',
    body=[rpoly([(12, 2.4), (21.9, 20.6), (2.1, 20.6)], [3.2, 3, 3])],
    holes=[so([(12, 9.3), (12, 13.5)], 2.2), circle(12, 17.1, 1.25)]),
  'circle-alert': dict(label='Alerta',
    body=[circle(12, 12, 9.7)],
    holes=[so([(12, 7), (12, 12.3)], 2.3), circle(12, 16.6, 1.3)]),
  'circle-help': dict(label='Dúvida',
    body=[circle(12, 12, 9.7)],
    holes=[so([(9.3, 9.5), (9.75, 7.95), (10.9, 6.95), (12.4, 6.75), (13.85, 7.25), (14.75, 8.45), (14.65, 9.95), (13.6, 11.05), (12.5, 11.8), (12, 12.6), (12, 13.1)], 2.2),
           circle(12, 17, 1.3)]),
  'check-check': dict(label='Conferido',
    bars=[("M3.4 12.8l4 4L16.4 7.8", 2.6), ("M11.5 15.3l2.1 2.1L20.4 10.6", 2.6)]),
  'check-circle': dict(label='Concluído',
    body=[circle(12, 12, 9.7)], holes=[CHECK]),
  'award': dict(label='Prêmio',
    body=[circle(12, 8.9, 6.6)],
    holes=[star(12, 9.25, 3.7, 1.75, 5, 0.7, 0.3)],
    detail=[rpoly(TL, [0.9, 0.6, 0.5, 0.3, 0.5]), rpoly(TR, [0.5, 0.3, 0.5, 0.6, 0.9])]),
  'crown': dict(label='Destaque',
    body=[rpoly([(4.4, 20.2), (2.6, 7.4), (8.2, 11.6), (12, 4), (15.8, 11.6), (21.4, 7.4), (19.6, 20.2)], [2, 1.6, 1.2, 1.6, 1.2, 1.6, 2])],
    holes=[so([(6.7, 16.5), (17.3, 16.5)], 1.6)]),
  'star': dict(label='Estrela',
    body=[star(12, 12.75, 10, 5, 5, 1.9, 0.9)]),
  'sparkles': dict(label='Brilho',
    body=[star(9.6, 13.4, 7.8, 2.9, 4, 1.2, 1.6)],
    detail=[star(18.3, 5.7, 3.6, 1.45, 4, 0.7, 0.7), star(18.7, 17.2, 2.7, 1.1, 4, 0.55, 0.55)]),
  'stethoscope': dict(label='Veterinário',
    body=[circle(17.1, 11.6, 3.1)], holes=[circle(17.1, 11.6, 1.15)],
    bars=[("M5.6 3.6V8.4a4 4 0 0 0 8 0V3.6", 2.6), ("M9.6 12.4V15.9a3.75 3.75 0 0 0 7.5 0V15.2", 2.6)]),
}
