import math
def f(v): 
    s=f"{v:.2f}".rstrip('0').rstrip('.'); return s if s not in('-0','') else '0'
def stroke_outline(pts,w):
    """closed outline of an open polyline, round caps, round outer joins, mitered inner joins"""
    h=w/2
    def norm(a,b):
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy); return (-dy/L*h,dx/L*h)
    def side(sign):
        out=[]
        n=len(pts)
        for i in range(n-1):
            a,b=pts[i],pts[i+1]; nx,ny=norm(a,b); nx*=sign; ny*=sign
            out.append(((a[0]+nx,a[1]+ny),(b[0]+nx,b[1]+ny)))
        return out
    def inter(s1,s2):
        (x1,y1),(x2,y2)=s1; (x3,y3),(x4,y4)=s2
        d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4)
        if abs(d)<1e-9: return s1[1]
        t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d
        return (x1+t*(x2-x1),y1+t*(y2-y1))
    def cross(i):
        a,b,c=pts[i-1],pts[i],pts[i+1]
        return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
    L=side(1); R=side(-1)
    d=f"M{f(L[0][0][0])} {f(L[0][0][1])}"
    for i,seg in enumerate(L):
        if i<len(L)-1:
            # left side is outer when turning right (cross<0 in screen coords? compute)
            c=cross(i+1)
            if c>0: # turning clockwise on screen -> left side (normal -dy,dx) is inner
                p=inter(seg,L[i+1]); d+=f"L{f(p[0])} {f(p[1])}"
            else:
                d+=f"L{f(seg[1][0])} {f(seg[1][1])}A{f(h)} {f(h)} 0 0 0 {f(L[i+1][0][0])} {f(L[i+1][0][1])}"
        else:
            d+=f"L{f(seg[1][0])} {f(seg[1][1])}"
    # end cap to right side
    d+=f"A{f(h)} {f(h)} 0 0 0 {f(R[-1][1][0])} {f(R[-1][1][1])}"
    for j in range(len(R)-1,-1,-1):
        seg=R[j]
        if j>0:
            c=cross(j)
            if c<0:
                p=inter(seg,R[j-1]); d+=f"L{f(p[0])} {f(p[1])}"
            else:
                d+=f"L{f(seg[0][0])} {f(seg[0][1])}A{f(h)} {f(h)} 0 0 0 {f(R[j-1][1][0])} {f(R[j-1][1][1])}"
        else:
            d+=f"L{f(seg[0][0])} {f(seg[0][1])}"
    d+=f"A{f(h)} {f(h)} 0 0 0 {f(L[0][0][0])} {f(L[0][0][1])}Z"
    return d
def circle(cx,cy,r): return f"M{f(cx+r)} {f(cy)}a{f(r)} {f(r)} 0 1 0 {f(-2*r)} 0a{f(r)} {f(r)} 0 1 0 {f(2*r)} 0z"
def ellipse(cx,cy,rx,ry): return f"M{f(cx+rx)} {f(cy)}a{f(rx)} {f(ry)} 0 1 0 {f(-2*rx)} 0a{f(rx)} {f(ry)} 0 1 0 {f(2*rx)} 0z"
def rellipse(cx,cy,rx,ry,deg):
    t=math.radians(deg); dx,dy=rx*math.cos(t),rx*math.sin(t)
    return f"M{f(cx+dx)} {f(cy+dy)}A{f(rx)} {f(ry)} {f(deg)} 1 0 {f(cx-dx)} {f(cy-dy)}A{f(rx)} {f(ry)} {f(deg)} 1 0 {f(cx+dx)} {f(cy+dy)}Z"
def smooth(pts,t=0.5):
    """closed Catmull-Rom spline through points -> cubic path"""
    n=len(pts); d=f"M{f(pts[0][0])} {f(pts[0][1])}"
    for i in range(n):
        p0,p1,p2,p3=pts[i-1],pts[i],pts[(i+1)%n],pts[(i+2)%n]
        c1=(p1[0]+(p2[0]-p0[0])*t/3,p1[1]+(p2[1]-p0[1])*t/3)
        c2=(p2[0]-(p3[0]-p1[0])*t/3,p2[1]-(p3[1]-p1[1])*t/3)
        d+=f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}"
    return d+"Z"
def mirrored_bust(segs, start):
    """segs: right half as [(c1,c2,end)] from top-center `start` clockwise to bottom-center.
    Returns a closed symmetric path (left half mirrored on x=12)."""
    m=lambda p:(24-p[0],p[1])
    d=f"M{f(start[0])} {f(start[1])}"
    for c1,c2,e in segs: d+=f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(e[0])} {f(e[1])}"
    pts=[start]+[s[2] for s in segs]
    for i in range(len(segs)-1,-1,-1):
        c1,c2,e=segs[i]; prev=pts[i]
        a,b,c=m(c2),m(c1),m(prev)
        d+=f"C{f(a[0])} {f(a[1])} {f(b[0])} {f(b[1])} {f(c[0])} {f(c[1])}"
    return d+"Z"
def L(a,b):
    """straight segment as cubic"""
    return ((a[0]+(b[0]-a[0])/3,a[1]+(b[1]-a[1])/3),(a[0]+2*(b[0]-a[0])/3,a[1]+2*(b[1]-a[1])/3),b)
def mirror_x(pts): return [(24-x,y) for x,y in pts]
