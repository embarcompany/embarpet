import sys, math; sys.path.insert(0, '.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth, f

def rpoly(pts, r):
    """closed polygon with every corner rounded by a Q curve (r = offset along each edge)"""
    n = len(pts); rs = r if isinstance(r, (list, tuple)) else [r]*n
    def off(v, w, d):
        dx, dy = w[0]-v[0], w[1]-v[1]; L = math.hypot(dx, dy); return (v[0]+dx/L*d, v[1]+dy/L*d)
    segs = []
    for i in range(n):
        a, v, c = pts[i-1], pts[i], pts[(i+1) % n]
        segs.append((off(v, a, rs[i]), v, off(v, c, rs[i])))
    d = f"M{f(segs[0][2][0])} {f(segs[0][2][1])}"
    for p1, v, p2 in segs[1:] + segs[:1]:
        d += f"L{f(p1[0])} {f(p1[1])}Q{f(v[0])} {f(v[1])} {f(p2[0])} {f(p2[1])}"
    return d + "Z"

def P(pts): return "M" + "L".join(f"{f(x)} {f(y)}" for x, y in pts)
def arcpt(cx, cy, r, deg):
    t = math.radians(deg); return (cx+r*math.cos(t), cy+r*math.sin(t))
def arc(cx, cy, r, a0, a1):
    """clockwise (screen) arc from angle a0 to a1, degrees"""
    p0, p1 = arcpt(cx, cy, r, a0), arcpt(cx, cy, r, a1)
    large = 1 if (a1-a0) % 360 > 180 else 0
    return f"M{f(p0[0])} {f(p0[1])}A{f(r)} {f(r)} 0 {large} 1 {f(p1[0])} {f(p1[1])}"

W = 2.6

# speaker body shared by volume and volume-x
SPEAKER = rpoly([(3.2, 8.8), (7.4, 8.8), (11.2, 4.2), (11.2, 19.8), (7.4, 15.2), (3.2, 15.2)], [1.6, 1.0, 1.6, 1.6, 1.0, 1.6])

# rotate-ccw: arc + solid head at the upper-left end, pointing down-left (ccw motion)
_P = arcpt(12, 12, 7.5, -135); _d = (-0.7071, 0.7071); _n = (0.7071, 0.7071)
_tip = (_P[0]+_d[0]*2.4, _P[1]+_d[1]*2.4); _B = (_P[0]-_d[0]*2.0, _P[1]-_d[1]*2.0)
_HEAD = rpoly([_tip, (_B[0]+_n[0]*3.3, _B[1]+_n[1]*3.3), (_B[0]-_n[0]*3.3, _B[1]-_n[1]*3.3)], [1.1, 1.1, 1.1])

# pencil at 45 deg: tip T, axis u (up-right), perpendicular v
_T = (4.1, 19.9); _u = (0.7071, -0.7071); _v = (0.7071, 0.7071)
def _pc(s, t): return (_T[0]+_u[0]*s+_v[0]*t, _T[1]+_u[1]*s+_v[1]*t)
_PTIP = rpoly([_pc(0, 0), _pc(4.6, 2.4), _pc(4.6, -2.4)], [1.0, 0.7, 0.7])
_PBODY = rpoly([_pc(6.3, 3.1), _pc(14.9, 3.1), _pc(14.9, -3.1), _pc(6.3, -3.1)], [0.8, 0.8, 0.8, 0.8])
_PEND = rpoly([_pc(16.6, 3.1), _pc(20.6, 3.1), _pc(20.6, -3.1), _pc(16.6, -3.1)], [0.8, 2.2, 2.2, 0.8])

EYE = "M12 5c4.6 0 8.1 3.3 9.5 6.1.3.6.3 1.2 0 1.8C20.1 15.7 16.6 19 12 19S3.9 15.7 2.5 12.9c-.3-.6-.3-1.2 0-1.8C3.9 8.3 7.4 5 12 5z"

ICONS = {
  'arrow-down': dict(label='Seta para baixo', bars=[("M12 4.5v14.5", W), ("M17.7 13.2l-5.7 5.7-5.7-5.7", W)]),
  'arrow-left': dict(label='Voltar', bars=[("M19.5 12H5", W), ("M10.8 6.3 5.1 12l5.7 5.7", W)]),
  'arrow-left-right': dict(label='Trocar origem e destino', bars=[
      ("M4.6 7.6h14.6", W), ("M15.6 4l3.6 3.6-3.6 3.6", W),
      ("M19.4 16.4H4.8", W), ("M8.4 12.8l-3.6 3.6 3.6 3.6", W)]),
  'chevron-left': dict(label='Anterior', bars=[("M14.6 6.3 8.9 12l5.7 5.7", W)]),
  'chevron-right': dict(label='Próximo', bars=[("M9.4 6.3l5.7 5.7-5.7 5.7", W)]),
  'menu': dict(label='Menu', bars=[("M4.5 6h15", W), ("M4.5 12h15", W), ("M4.5 18h15", W)]),
  'minus': dict(label='Menos', bars=[("M5 12h14", W)]),
  'plus': dict(label='Mais', bars=[("M12 5v14", W), ("M5 12h14", W)]),
  'x': dict(label='Fechar', bars=[("M6.5 6.5l11 11", W), ("M17.5 6.5l-11 11", W)]),
  'play': dict(label='Assistir', body=[rpoly([(6.4, 3.6), (20.4, 12), (6.4, 20.4)], [2.6, 2.6, 2.6])]),
  'pause': dict(label='Pausar', body=[rpoly([(6, 4.5), (10, 4.5), (10, 19.5), (6, 19.5)], 1.8),
                                     rpoly([(14, 4.5), (18, 4.5), (18, 19.5), (14, 19.5)], 1.8)]),
  'rotate-ccw': dict(label='Recomeçar', bars=[(arc(12, 12, 7.5, -126, 165), W)], detail=[_HEAD]),
  'search': dict(label='Buscar', body=[circle(10.4, 10.4, 7.1)], holes=[circle(10.4, 10.4, 4.2)],
                 bars=[("M16 16l3.8 3.8", W)]),
  'settings': dict(label='Filtros', bars=[("M4.3 7.6h15.4", W), ("M4.3 16.4h15.4", W)],
                   detail=[circle(15.2, 7.6, 3), circle(8.8, 16.4, 3)]),
  'pencil': dict(label='Editar', body=[_PTIP, _PBODY, _PEND]),
  'loader': dict(label='Carregando', bars=[(arc(12, 12, 8, -90, 180), W)]),
  'volume': dict(label='Som ligado', body=[SPEAKER],
                 bars=[(arc(10.9, 12, 4.4, -38, 38), W), (arc(10.9, 12, 8.5, -40, 40), W)]),
  'volume-x': dict(label='Sem som', body=[SPEAKER],
                   bars=[("M14.6 9.4l5 5", W), ("M19.6 9.4l-5 5", W)]),
  'eye': dict(label='Ver', body=[EYE], holes=[circle(12, 12, 4.5)], detail=[circle(12, 12, 2.6)]),
}
