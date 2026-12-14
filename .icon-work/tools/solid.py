import json,sys,html
sys.path.insert(0,'.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth
I={}
I['arrow-right']=dict(label='Seta',bars=[("M4.5 12h14.5",2.6),("M13.2 6.3l5.7 5.7-5.7 5.7",2.6)])
I['check']=dict(label='Feito',bars=[("M5 12.6l4.3 4.3L19 7.2",2.6)])
I['chevron-down']=dict(label='Abrir',bars=[("M6.3 9.4l5.7 5.7 5.7-5.7",2.6)])
I['plane']=dict(label='Avião',body=["M19 9.8H15.5L11.3 3.9Q11 3.4 10.4 3.4H9.4Q8.8 3.4 8.9 4L10 9.8H7.7L5.9 6.9Q5.6 6.4 5 6.4H4.4Q3.7 6.4 3.8 7.1L4.4 9.8H4.2A2.2 2.2 0 0 0 4.2 14.2H4.4L3.8 16.9Q3.7 17.6 4.4 17.6H5Q5.6 17.6 5.9 17.1L7.7 14.2H10L8.9 20Q8.8 20.6 9.4 20.6H10.4Q11 20.6 11.3 20.1L15.5 14.2H19A2.2 2.2 0 0 0 19 9.8Z"],
  holes=[so([(16.2,12),(18.6,12)],1.6)])
I['map-pin']=dict(label='Local',body=["M12 2.5a7.5 7.5 0 0 1 7.5 7.5c0 4.3-3.6 7.9-6.2 10.1a2 2 0 0 1-2.6 0C8.1 17.9 4.5 14.3 4.5 10A7.5 7.5 0 0 1 12 2.5z"],holes=[circle(12,10,2.7)])
I['shield-check']=dict(label='Seguro',body=["M11.2 2.6 5.3 4.8A2 2 0 0 0 4 6.7V11c0 5 3.4 8.9 7.3 10.4a2 2 0 0 0 1.4 0C16.6 19.9 20 16 20 11V6.7a2 2 0 0 0-1.3-1.9l-5.9-2.2a2.3 2.3 0 0 0-1.6 0z"],
  holes=[so([(8.5,11.9),(10.9,14.3),(15.5,9.7)],2.3)])
NA=[(6.5,6.3),(9,5),(11,5.4),(11.4,6.6),(10.4,7.4),(11,8.6),(10.2,9.8),(9.6,10.6),(10.6,12.2),(10,12.6),(8.6,11.4),(7.2,10.8),(6,9.4),(4.6,9.2),(4.6,8)]
SA=[(10.8,13.2),(12.6,13.6),(14,14.8),(13.6,16.6),(12.4,18.2),(11.4,19.9),(10.9,19.5),(11,17.6),(10.2,15.6),(10,14.2)]
EA=[(13.8,5.2),(15.4,4.6),(16.8,5.6),(16.4,7),(17.6,7.6),(18.8,8.8),(19.4,10.6),(18.4,11.6),(17.8,13.8),(16.6,15.6),(15.6,17.2),(14.8,16.8),(14.6,14.6),(13.8,12.6),(13.6,11),(14.4,9.4),(14,8.4),(14.6,7.4),(13.6,6.6)]
I['globe']=dict(label='Mundo',body=[circle(12,12,9.7)],holes=[smooth(NA,.6),smooth(SA,.6),smooth(EA,.6)])
COLLAR=lambda y: so([(8.2,y),(10,y+.8),(12,y+1.1),(14,y+.8),(15.8,y)],1.1)
I['dog']=dict(label='Cachorro',body=["M12 3C14.6 3 16.4 4.2 17.2 5.6C18.6 5.2 20.4 5.8 20.9 7.4C21.4 9.2 20.9 11.8 19.8 13.2C19.3 13.8 18.5 13.7 18.2 13C18 14.6 17.4 15.9 16.6 16.8L18.6 19.4C19 19.9 19.2 20.6 19.2 21.2V21.6H4.8V21.2C4.8 20.6 5 19.9 5.4 19.4L7.4 16.8C6.6 15.9 6 14.6 5.8 13C5.5 13.7 4.7 13.8 4.2 13.2C3.1 11.8 2.6 9.2 3.1 7.4C3.6 5.8 5.4 5.2 6.8 5.6C7.6 4.2 9.4 3 12 3Z"],
  holes=[so([(7.7,6.8),(7.2,9.4),(7,12)],1.1), so([(16.3,6.8),(16.8,9.4),(17,12)],1.1),
         circle(9.7,10.1,1.05), circle(14.3,10.1,1.05),
         "M10.6 12h2.8c.5 0 .8.6.4 1l-1.3 1.1c-.3.2-.7.2-1 0l-1.3-1.1c-.4-.4-.1-1 .4-1z",
         so([(10,15),(11,15.8),(12,15.2),(13,15.8),(14,15)],.95), COLLAR(18.5)])
I['cat']=dict(label='Gato',body=["M12 6.4C13.4 6.4 14.6 6.7 15.6 7.2L18.6 3.9C19.2 3.3 20.1 3.6 20.1 4.5L20.2 9.6C20.6 10.6 20.8 11.6 20.8 12.6C20.8 14.8 19.6 16.4 17.6 17.2L18.8 19.2C19.1 19.7 19.2 20.4 19.2 21V21.6H4.8V21C4.8 20.4 4.9 19.7 5.2 19.2L6.4 17.2C4.4 16.4 3.2 14.8 3.2 12.6C3.2 11.6 3.4 10.6 3.8 9.6L3.9 4.5C3.9 3.6 4.8 3.3 5.4 3.9L8.4 7.2C9.4 6.7 10.6 6.4 12 6.4Z"],
  holes=[ellipse(9,11.6,1,1.45), ellipse(15,11.6,1,1.45),
         "M11 13.8h2c.4 0 .6.5.3.8l-1 .9c-.2.2-.4.2-.6 0l-1-.9c-.3-.3-.1-.8.3-.8z",
         so([(10.3,15.6),(11.15,16.2),(12,15.6),(12.85,16.2),(13.7,15.6)],.9), COLLAR(18.9)])
I['paw-print']=dict(label='Pata',body=["M12 11.6c-1.6 0-2.8 1.3-3.8 2.9-.9 1.4-2.2 2.3-2.2 3.9 0 1.5 1.2 2.4 2.6 2.4 1.2 0 2.1-.6 3.4-.6s2.2.6 3.4.6c1.4 0 2.6-.9 2.6-2.4 0-1.6-1.3-2.5-2.2-3.9-1-1.6-2.2-2.9-3.8-2.9z"],
  detail=[rellipse(9.3,6.2,1.9,2.5,-12),rellipse(14.7,6.2,1.9,2.5,12),rellipse(5.3,10.6,1.8,2.3,-35),rellipse(18.7,10.6,1.8,2.3,35)])
import glob,importlib.util,os
for gf in sorted(glob.glob('.icon-work/groups/*.py')):
    spec=importlib.util.spec_from_file_location(os.path.basename(gf)[:-3],gf); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for k,v in m.ICONS.items(): v.setdefault('group',os.path.basename(gf)[:-3]); I[k]=v
order=list(I)
def to_icons_json(names=None):
    icons=[]
    for n in (names or order):
        ic=I[n]; sh=[]
        if ic.get('body'): sh.append({"type":"path","d":"".join(ic['body']+ic.get('holes',[])),"fillRule":"evenodd"})
        elif ic.get('holes'): raise SystemExit(n+': holes without body')
        for d in ic.get('detail',[]): sh.append({"type":"path","d":d})
        for d,w in ic.get('bars',[]): sh.append({"type":"path","d":d,"bar":w})
        icons.append({"name":n,"label":ic['label'],"group":ic.get('group','sample'),"shapes":sh})
    return {"package":{"name":"embarpet-icons","version":"1.0.0"},"framework":"react","style":"../icon-style-solid.json","icons":icons}
def svg(name,mode,size):
    ic=I[name]; o=[]
    body=ic.get('body',[]); holes=ic.get('holes',[]); det=ic.get('detail',[]); bars=ic.get('bars',[])
    if mode=='C':
        if body: o.append(f'<path fill-rule="evenodd" fill="currentColor" d="{"".join(body+holes)}"/>')
        for d in det: o.append(f'<path fill="currentColor" d="{d}"/>')
    else:
        if body: o.append(f'<path class="b" d="{"".join(body)}"/>')
        for d in holes+det: o.append(f'<path fill="currentColor" d="{d}"/>')
    for d,w in bars: o.append(f'<path fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" d="{d}"/>')
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24">{"".join(o)}</svg>'
if __name__=='__main__' and sys.argv[1:2]==['json']:
    g=sys.argv[2] if len(sys.argv)>2 else 'all'; names=[n for n in order if g=='all' or I[n].get('group')==g]
    out=f'.icon-work/solid/icons-{g}.json'; json.dump(to_icons_json(names),open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1); print(out,len(names),'icons')
elif __name__=='__main__' and sys.argv[1:2]==['board']:
    g=sys.argv[2]; names=[n for n in order if I[n].get('group')==g] if g!='all' else order
    ref=['arrow-right','check','map-pin','shield-check','plane','globe']
    def cell(n): return f'<div class="c"><div class="big">{svg(n,"C",96)}</div><div class="row">{svg(n,"C",24)}{svg(n,"C",16)}</div><div class="row dark">{svg(n,"C",24)}{svg(n,"C",16)}</div><b>{n}</b></div>'
    page='<!doctype html><meta charset=utf-8><style>body{font-family:Montserrat,Arial;background:#f7fbfb;color:#05434a;margin:16px}.g{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.c{background:#fff;border:1px solid #d8e8e5;border-radius:12px;padding:8px;display:grid;gap:6px;justify-items:center}.big{background:linear-gradient(#e2f0ee,#e2f0ee) 50% 50%/80px 80px no-repeat;border-radius:6px}.row{display:flex;gap:10px;align-items:center;padding:5px 10px;border-radius:999px}.dark{background:#05434a;color:#fff}b{font-size:11px}h3{font-size:13px}</style><h3>reference (approved)</h3><div class="g">'+''.join(cell(n) for n in ref)+'</div><h3>'+g+'</h3><div class="g">'+''.join(cell(n) for n in names)+'</div>'
    open(f'.icon-work/solid/board-{g}.html','w',encoding='utf-8').write(page); print(f'.icon-work/solid/board-{g}.html', len(names))
elif __name__=='__main__':
    def block(t,mode):
        cells=''.join(f'<div class="c"><div class="big">{svg(n,mode,80)}</div><div class="row">{svg(n,mode,24)}{svg(n,mode,16)}</div><div class="row dark">{svg(n,mode,24)}{svg(n,mode,16)}</div><b>{I[n]["label"]}</b></div>' for n in order)
        return f'<h2>{t}</h2><div class="g">{cells}</div>'
    print('''<!doctype html><meta charset=utf-8><style>body{font-family:Montserrat,Arial;background:#f7fbfb;color:#05434a;margin:24px}h2{font-size:18px;margin:24px 0 12px}.g{display:grid;grid-template-columns:repeat(10,1fr);gap:10px}.c{background:#fff;border:1px solid #d8e8e5;border-radius:14px;padding:10px;display:grid;gap:8px;justify-items:center}.big{background:repeating-linear-gradient(0deg,#eef5f4 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#eef5f4 0 1px,transparent 1px 4px);border-radius:8px}.row{display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:999px}.dark{background:#05434a;color:#fff}b{font-size:12px;font-weight:600}.b{fill:#00d1e2;fill-opacity:.35}.dark .b{fill-opacity:.55}</style>'''+block('Amostra: cheio, uma cor (cachorro e gato sentados, mundo com continentes)','C'))
