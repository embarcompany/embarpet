import sys,json
sys.path.insert(0,'.icon-work/tools')
from solid import I
ALIAS={'Clock3':'clock','Globe2':'globe','HelpCircle':'circle-help','UsersRound':'users','Settings2':'settings','Loader2':'loader','Volume2':'volume','CheckCircle2':'check-circle'}
def pascal(k): return ''.join(p.capitalize() for p in k.split('-'))
lines=['/* Coleção própria de ícones da Embarpet: cheios, uma cor, cantos bem redondos e detalhes vazados.',
 '   Gerado por .icon-work/tools/gen_tsx.py a partir do desenho aprovado; edite a fonte e gere de novo. */',
 'import { forwardRef, type ForwardRefExoticComponent, type RefAttributes, type SVGProps } from "react";','',
 'export type EpIconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & { size?: number | string; strokeWidth?: number | string; absoluteStrokeWidth?: boolean; title?: string };',
 'export type EpIcon = ForwardRefExoticComponent<EpIconProps & RefAttributes<SVGSVGElement>>;',
 'type Def = { d?: string; f?: string[]; b?: [string, number][] };','',
 'function make(name: string, def: Def): EpIcon {',
 '  const Icon = forwardRef<SVGSVGElement, EpIconProps>(({ size = 24, strokeWidth, absoluteStrokeWidth: _absolute, fill: _fill, className, title, children, ...rest }, ref) => {',
 '    const bar = Math.min(3.2, Math.max(2.2, 1.3 * Number(strokeWidth ?? 2)));',
 '    const labelled = Boolean(title || rest["aria-label"] || rest["aria-labelledby"]);',
 '    return (',
 '      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className ? `ep-icon ep-icon-${name} ${className}` : `ep-icon ep-icon-${name}`} aria-hidden={labelled ? undefined : true} role={title ? "img" : undefined} {...rest}>',
 '        {title ? <title>{title}</title> : null}',
 '        {def.d ? <path d={def.d} fill="currentColor" fillRule="evenodd" clipRule="evenodd" /> : null}',
 '        {def.f?.map((d, index) => <path key={`f${index}`} d={d} fill="currentColor" />)}',
 '        {def.b?.map(([d, width], index) => <path key={`b${index}`} d={d} fill="none" stroke="currentColor" strokeWidth={width === 2.6 ? bar : width} strokeLinecap="round" strokeLinejoin="round" />)}',
 '        {children}',
 '      </svg>',
 '    );',
 '  });',
 '  Icon.displayName = name;',
 '  return Icon;',
 '}','']
seen={}
for k,ic in I.items():
    d={}
    if ic.get('body'): d['d']=''.join(ic['body']+ic.get('holes',[]))
    if ic.get('detail'): d['f']=ic['detail']
    if ic.get('bars'): d['b']=[[p,w] for p,w in ic['bars']]
    n=pascal(k); seen[k]=n
    lines.append(f'export const {n} = /* @__PURE__ */ make("{k}", {json.dumps(d,ensure_ascii=False)});')
lines.append('')
for a,k in ALIAS.items():
    if k in seen: lines.append(f'export const {a} = {seen[k]};')
open(sys.argv[1],'w',encoding='utf-8',newline='\n').write('\n'.join(lines)+'\n')
print('components:',len(seen),'aliases:',sum(1 for k in ALIAS.values() if k in seen))
