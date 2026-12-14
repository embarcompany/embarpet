import sys, math, re; sys.path.insert(0, '.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth, f

def rr(x, y, w, h, r):
    return (f"M{f(x+r)} {f(y)}H{f(x+w-r)}A{f(r)} {f(r)} 0 0 1 {f(x+w)} {f(y+r)}V{f(y+h-r)}"
            f"A{f(r)} {f(r)} 0 0 1 {f(x+w-r)} {f(y+h)}H{f(x+r)}A{f(r)} {f(r)} 0 0 1 {f(x)} {f(y+h-r)}"
            f"V{f(y+r)}A{f(r)} {f(r)} 0 0 1 {f(x+r)} {f(y)}Z")

def poly_round(pts, radii):
    """closed polygon, each corner rounded with a Q curve of the given cut length"""
    n = len(pts); segs = []
    for i in range(n):
        p0, p1, p2 = pts[i-1], pts[i], pts[(i+1) % n]; r = radii[i]
        def toward(a, b, d):
            L = math.hypot(b[0]-a[0], b[1]-a[1]); return (a[0]+(b[0]-a[0])*d/L, a[1]+(b[1]-a[1])*d/L)
        segs.append((toward(p1, p0, r), p1, toward(p1, p2, r)))
    d = f"M{f(segs[0][0][0])} {f(segs[0][0][1])}"
    for a, c, b in segs:
        d += f"L{f(a[0])} {f(a[1])}Q{f(c[0])} {f(c[1])} {f(b[0])} {f(b[1])}"
    return d + "Z"

def xform(d, fn, s):
    """apply point transform fn to an absolute path using M L H V Q A Z; s = scale for arc radii"""
    toks = re.findall(r'[MLHVQAZ]|-?\d*\.?\d+', d); out = ''; i = 0; cur = (0, 0); cmd = None
    def num():
        nonlocal i; v = float(toks[i]); i += 1; return v
    def P(p): q = fn(p); return f"{f(q[0])} {f(q[1])}"
    while i < len(toks):
        if re.match(r'[A-Z]', toks[i]): cmd = toks[i]; i += 1
        if cmd == 'Z': out += 'Z'; continue
        if cmd in 'ML': cur = (num(), num()); out += cmd + P(cur)
        elif cmd == 'H': cur = (num(), cur[1]); out += 'L' + P(cur)
        elif cmd == 'V': cur = (cur[0], num()); out += 'L' + P(cur)
        elif cmd == 'Q':
            c = (num(), num()); cur = (num(), num()); out += 'Q' + P(c) + ' ' + P(cur)
        elif cmd == 'A':
            rx, ry, rot, la, sw = num(), num(), num(), int(num()), int(num()); cur = (num(), num())
            out += f"A{f(rx*s)} {f(ry*s)} 0 {la} {sw} " + P(cur)
    return out

PLANE = "M19 9.8H15.5L11.3 3.9Q11 3.4 10.4 3.4H9.4Q8.8 3.4 8.9 4L10 9.8H7.7L5.9 6.9Q5.6 6.4 5 6.4H4.4Q3.7 6.4 3.8 7.1L4.4 9.8H4.2A2.2 2.2 0 0 0 4.2 14.2H4.4L3.8 16.9Q3.7 17.6 4.4 17.6H5Q5.6 17.6 5.9 17.1L7.7 14.2H10L8.9 20Q8.8 20.6 9.4 20.6H10.4Q11 20.6 11.3 20.1L15.5 14.2H19A2.2 2.2 0 0 0 19 9.8Z"
TA, TS, TX, TY = -30, 0.86, 12.4, 9.4   # angle, scale, new centre
def _t(p):
    a = math.radians(TA); x, y = p[0]-12, p[1]-12
    return (TX + TS*(x*math.cos(a) - y*math.sin(a)), TY + TS*(x*math.sin(a) + y*math.cos(a)))
def _tp(pts): return [_t(p) for p in pts]

def cal(holes):
    return dict(body=[rr(3, 5, 18, 16.2, 3.2)],
                holes=[so([(6.4, 10.2), (17.6, 10.2)], 1.6)] + holes,
                bars=[("M8 3.3V6.2", 2.6), ("M16 3.3V6.2", 2.6)])

PIN = "M12 2.5a7.5 7.5 0 0 1 7.5 7.5c0 4.3-3.6 7.9-6.2 10.1a2 2 0 0 1-2.6 0C8.1 17.9 4.5 14.3 4.5 10A7.5 7.5 0 0 1 12 2.5z"
PS, PX, PY = 0.48, 18.2, 2.3
def pin_small():
    # scaled map pin, top centre at (PX, PY)
    s = PS
    return (f"M{f(PX)} {f(PY)}a{f(7.5*s)} {f(7.5*s)} 0 0 1 {f(7.5*s)} {f(7.5*s)}"
            f"c0 {f(4.3*s)}-{f(3.6*s)} {f(7.9*s)}-{f(6.2*s)} {f(10.1*s)}a{f(2*s)} {f(2*s)} 0 0 1-{f(2.6*s)} 0"
            f"C{f(PX-3.9*s)} {f(PY+15.4*s)} {f(PX-7.5*s)} {f(PY+11.8*s)} {f(PX-7.5*s)} {f(PY+7.5*s)}"
            f"A{f(7.5*s)} {f(7.5*s)} 0 0 1 {f(PX)} {f(PY)}z")

ICONS = {
  'plane-takeoff': dict(label='Decolagem', body=[xform(PLANE, _t, TS)],
                        holes=[so(_tp([(16.2, 12), (18.6, 12)]), 1.5)],
                        bars=[("M3.4 20.7H20.6", 2.6)]),
  'compass': dict(label='Bússola', body=[circle(12, 12, 9.7)], holes=[circle(12, 12, 7.6)],
                  detail=[poly_round([(16, 8), (14, 14), (8, 16), (10, 10)], [1.1, .9, 1.1, .9])]),
  'locate-fixed': dict(label='Minha localização', body=[circle(12, 12, 6.4)], holes=[circle(12, 12, 4.1)],
                       detail=[circle(12, 12, 2.1)],
                       bars=[("M12 3.3V6.4", 2.6), ("M12 17.6V20.7", 2.6), ("M3.3 12H6.4", 2.6), ("M17.6 12H20.7", 2.6)]),
  'luggage': dict(label='Bagagem', body=["M6.5 7.5H7A1 1 0 0 0 8 6.5V5.5Q8 2.6 10.9 2.6H13.1Q16 2.6 16 5.5V6.5A1 1 0 0 0 17 7.5H17.5A3 3 0 0 1 20.5 10.5V17.5A3 3 0 0 1 17.5 20.5H6.5A3 3 0 0 1 3.5 17.5V10.5A3 3 0 0 1 6.5 7.5Z"],
                  holes=[rr(9.8, 4.4, 4.4, 2.2, 1.1), so([(8.4, 10.9), (8.4, 17.1)], 1.8), so([(15.6, 10.9), (15.6, 17.1)], 1.8)]),
  'package': dict(label='Pacote', body=[rr(3, 3.5, 18, 17, 3.2)],
                  holes=[poly_round([(4.7, 8.4), (10.9, 8.4), (10.9, 5.4), (13.1, 5.4), (13.1, 8.4), (19.3, 8.4), (19.3, 10), (4.7, 10)],
                                    [.8, .5, .8, .8, .5, .8, .8, .8])]),
  'route': dict(label='Rota', body=[pin_small()], holes=[circle(PX, PY + 7.5*PS, 1.3)],
                detail=[circle(4.7, 19, 2.4)],
                bars=[("M9.7 19H13.5A3 3 0 0 0 13.5 13H9A3 3 0 0 1 9 7H11.6", 2.6)]),
  'home': dict(label='Casa', body=[poly_round([(12, 2.6), (20.4, 9.8), (20.4, 21), (3.6, 21), (3.6, 9.8)], [1.6, 1.6, 3, 3, 1.6])],
               holes=["M9.8 18.6V15.6A2.2 2.2 0 0 1 14.2 15.6V18.6Q14.2 19.4 13.4 19.4H10.6Q9.8 19.4 9.8 18.6Z"]),
  'target': dict(label='Alvo', body=[circle(12, 12, 9.7)], holes=[circle(12, 12, 7.3)], detail=[circle(12, 12, 4.6)]),
  'calendar': dict(label='Calendário', **cal([])),
  'calendar-check': dict(label='Data confirmada', **cal([so([(9, 15.4), (11.2, 17.6), (15.2, 13.6)], 1.9)])),
  'calendar-days': dict(label='Dias', **cal([circle(x, y, 1.05) for y in (14.2, 17.6) for x in (8, 12, 16)])),
  'clock': dict(label='Horário', body=[circle(12, 12, 9.7)], holes=[so([(12, 7.5), (12, 12), (15, 13.5)], 2)]),
}
