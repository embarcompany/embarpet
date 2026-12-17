import sys, math; sys.path.insert(0, '.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth, f

def rr(x, y, w, h, r):
    return (f"M{f(x+r)} {f(y)}H{f(x+w-r)}A{f(r)} {f(r)} 0 0 1 {f(x+w)} {f(y+r)}V{f(y+h-r)}"
            f"A{f(r)} {f(r)} 0 0 1 {f(x+w-r)} {f(y+h)}H{f(x+r)}A{f(r)} {f(r)} 0 0 1 {f(x)} {f(y+h-r)}"
            f"V{f(y+r)}A{f(r)} {f(r)} 0 0 1 {f(x+r)} {f(y)}Z")

def crescent(b, rb, c, rc):
    """circle (b, rb) minus circle (c, rc): the part of b away from c"""
    dx, dy = c[0]-b[0], c[1]-b[1]; d = math.hypot(dx, dy)
    a = (rb*rb - rc*rc + d*d) / (2*d); h = math.sqrt(rb*rb - a*a)
    mx, my = b[0]+a*dx/d, b[1]+a*dy/d
    p1 = (mx - h*dy/d, my + h*dx/d); p2 = (mx + h*dy/d, my - h*dx/d)
    return (f"M{f(p1[0])} {f(p1[1])}A{f(rb)} {f(rb)} 0 1 1 {f(p2[0])} {f(p2[1])}"
            f"A{f(rc)} {f(rc)} 0 0 0 {f(p1[0])} {f(p1[1])}Z")

# shared speech bubble (round, soft tail bottom-left)
BUBBLE = "M8.1 19.05A8.6 8.6 0 1 0 4.95 15.9Q4.6 17.1 4.15 18.9Q3.75 20.45 5.3 20.05Q6.6 19.7 8.1 19.05Z"
# shared square bubble
SQBUBBLE = ("M6.5 3H17.5A3.5 3.5 0 0 1 21 6.5V14A3.5 3.5 0 0 1 17.5 17.5H10.4L6.7 20.6"
            "Q5.2 21.8 5.2 19.9V17.4Q3 17.1 3 14.3V6.5A3.5 3.5 0 0 1 6.5 3Z")
# shared person
HEAD = circle(12, 7.4, 4.3)
SHOULDERS = "M4 20A1.5 1.5 0 0 0 5.5 21.5H18.5A1.5 1.5 0 0 0 20 20V19.4C20 15.9 17.1 13.2 13.6 13.2H10.4C6.9 13.2 4 15.9 4 19.4Z"
# shared heart
HEART = ("M12 20.6C11.6 20.6 11.2 20.45 10.9 20.2C6.4 16.9 2.8 13.7 2.8 9.2C2.8 6.2 5 4 7.8 4"
         "C9.2 4 10.4 4.6 11.3 5.6Q12 6.4 12.7 5.6C13.6 4.6 14.8 4 16.2 4C19 4 21.2 6.2 21.2 9.2"
         "C21.2 13.7 17.6 16.9 13.1 20.2C12.8 20.45 12.4 20.6 12 20.6Z")
# shared document (page with notch + folded flap)
PAGE = ("M6.8 2H12.6V7.4A2 2 0 0 0 14.6 9.4H20V19.2A2.8 2.8 0 0 1 17.2 22H6.8A2.8 2.8 0 0 1 4 19.2"
        "V4.8A2.8 2.8 0 0 1 6.8 2Z")
FLAP = "M14.1 3.6Q14.1 2.5 14.9 3.3L18.7 7.1Q19.5 7.9 18.4 7.9H15.1Q14.1 7.9 14.1 6.9Z"

ICONS = {
  'message-circle': dict(label='Mensagem', body=[BUBBLE],
      holes=[circle(8.5, 11.6, 1.2), circle(12.4, 11.6, 1.2), circle(16.3, 11.6, 1.2)]),
  'message-circle-question': dict(label='Dúvida', body=[BUBBLE],
      holes=[so([(10.1, 9.4), (10.5, 8.1), (11.5, 7.3), (12.6, 7.1), (13.7, 7.4), (14.5, 8.3), (14.6, 9.5),
                 (14.1, 10.5), (13.1, 11.2), (12.5, 11.9), (12.4, 12.7)], 2.0),
             circle(12.4, 16.2, 1.2)]),
  'message-square-warning': dict(label='Aviso', body=[SQBUBBLE],
      holes=[so([(12, 6.6), (12, 10.4)], 2.2), circle(12, 13.9, 1.25)]),
  'headset': dict(label='Atendimento',
      body=[rr(2.8, 11.2, 5.4, 7.2, 2.2), rr(15.8, 11.2, 5.4, 7.2, 2.2)],
      bars=[("M4.6 13V11a7.4 7.4 0 0 1 14.8 0v2", 2.6), ("M18.5 18.2v.1a2.2 2.2 0 0 1-2.2 2.2h-2.4", 2.6)]),
  'smartphone': dict(label='Celular', body=[rr(5.4, 2, 13.2, 20, 3.4)],
      holes=[rr(7.6, 4.4, 8.8, 13.2, 1.3), so([(10.9, 19.6), (13.1, 19.6)], 1.4)]),
  'user-round': dict(label='Pessoa', body=[HEAD, SHOULDERS]),
  'users': dict(label='Pessoas',
      body=[circle(9.4, 8.2, 3.7),
            "M2.6 20.1A1.4 1.4 0 0 0 4 21.5H14.8A1.4 1.4 0 0 0 16.2 20.1V19.4C16.2 16 13.6 13.4 10.2 13.4H8.6C5.2 13.4 2.6 16 2.6 19.4Z",
            crescent((16.4, 6.4), 3.2, (9.4, 8.2), 5.2),
            "M17.7 21.5H20A1.5 1.5 0 0 0 21.5 20V18.4C21.5 14.8 19.2 11.3 15.9 11.3H15.2C14.6 11.3 14.4 12 14.9 12.3C16.6 13.5 17.7 15.9 17.7 19.4Z"]),
  'heart': dict(label='Cuidado', body=[HEART]),
  'heart-handshake': dict(label='Parceria', body=[HEART],
      holes=[so([(5.9, 11.4), (8.4, 11.4), (10.5, 13.5), (12.2, 11.8), (13.8, 13.4), (15.8, 11.4), (18.1, 11.4)], 1.8)]),
  'file-text': dict(label='Documento', body=[PAGE], detail=[FLAP],
      holes=[so([(7.6, 9.4), (9.6, 9.4)], 1.8), so([(7.6, 13), (16.4, 13)], 1.8), so([(7.6, 16.6), (16.4, 16.6)], 1.8)]),
  'clipboard-check': dict(label='Checklist',
      body=["M3.8 7.4A2.8 2.8 0 0 1 6.6 4.6H7.23A3.1 3.1 0 0 0 10.3 7.3H13.7A3.1 3.1 0 0 0 16.77 4.6H17.4A2.8 2.8 0 0 1 20.2 7.4"
            "V19.2A2.8 2.8 0 0 1 17.4 22H6.6A2.8 2.8 0 0 1 3.8 19.2Z"],
      detail=[rr(8.7, 2, 6.6, 3.8, 1.6)],
      holes=[so([(8.4, 14.4), (10.9, 16.9), (15.6, 12.2)], 2.3)]),
  'list-checks': dict(label='Lista',
      bars=[("M3.6 7.4l1.9 1.9 3.4-3.4", 2.6), ("M3.6 16.4l1.9 1.9 3.4-3.4", 2.6),
            ("M12.6 7.6h7.6", 2.6), ("M12.6 16.6h7.6", 2.6)]),
}
