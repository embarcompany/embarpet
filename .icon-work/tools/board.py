import json,sys,html
src=json.load(open(sys.argv[1],encoding='utf-8'))
def svg(ic,size):
    out=[]
    for s in ic['shapes']:
        t=s['type']; tone=s.get('tone','line')
        attrs={k:v for k,v in s.items() if k not in('type','tone','paint','note','bar','illo','fillRule')}
        a=' '.join(f'{k}="{v}"' for k,v in attrs.items())
        if tone=='tint': st='stroke="none" style="fill:var(--tint,currentColor);fill-opacity:var(--tint-o,.16)"'
        elif s.get('paint')=='fill': st='fill="currentColor" stroke="none"'
        else: st='fill="none"'
        out.append(f'<{t} {a} {st}/>')
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{"".join(out)}</svg>'
def block(title,cls):
    cells=''.join(f'<div class="c"><div class="big">{svg(i,80)}</div><div class="row">{svg(i,24)}{svg(i,16)}</div><div class="row dark">{svg(i,24)}{svg(i,16)}</div><b>{html.escape(i["label"])}</b></div>' for i in src['icons'])
    return f'<h2>{title}</h2><div class="g {cls}">{cells}</div>'
print('''<!doctype html><meta charset=utf-8><style>body{font-family:Montserrat,Arial;background:#f7fbfb;color:#05434a;margin:24px}h2{font-size:18px;margin:24px 0 12px}.g{display:grid;grid-template-columns:repeat(10,1fr);gap:10px}.c{background:#fff;border:1px solid #d8e8e5;border-radius:14px;padding:10px;display:grid;gap:8px;justify-items:center}.big{background:repeating-linear-gradient(0deg,#eef5f4 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#eef5f4 0 1px,transparent 1px 4px);border-radius:8px}.row{display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:999px}.dark{background:#05434a;color:#fff}b{font-size:12px;font-weight:600}
.none{--tint-o:0}.same{--tint:currentColor;--tint-o:.14}.turq{--tint:#00d1e2;--tint-o:.28}.turq .dark{--tint-o:.35}</style>'''+block('Sem pintura (como estava)','none')+block('A: pintura clarinha da mesma cor do traço','same')+block('B: pintura turquesa da marca','turq'))
