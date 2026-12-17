# Embarpet icon style (approved sample)

Read `.icon-work/tools/solid.py` (the 10 approved icons at the top) and `.icon-work/tools/geom.py` (helpers) before drawing.

## Look
- **Solid, one color, cut-out details.** Like chunky friendly glyph sets: a heavy filled silhouette, with the identifying detail cut out as negative space (hole). No outlines/strokes on solids.
- **Very rounded.** Every outer corner rounded (radius about 2 to 3.5 on the 24 grid); inner corners about 1 to 1.5. Tips of triangles/points rounded with a small arc or Q curve. Nothing sharp. Matches Montserrat (geometric, round bowls) and pill buttons.
- **Lines that must be lines** (arrows, chevrons, check, plus, minus, x, menu bars, hands of a clock if not cut out) are thick round-capped bars: `bars=[(d, 2.6)]`. Always width 2.6. Same arrow head as `arrow-right` (head arms 5.7 long at 45 degrees).
- Front-facing, flat, no perspective. Two or three meaningful parts. Reuse sub-shapes across the set (same clock face, same speech bubble, same document corner, same person).
- Pet details (ears, paw) only on pet icons.

## Grid
- viewBox 0 0 24 24. Live area 2 to 22: nothing (including bar caps: a bar of width 2.6 extends 1.3 past its endpoints) may go outside 2..22.
- Keylines: circles diameter 19 to 20 centered at 12,12; squares about 18x18 at 3,3; portrait 16x20; landscape 20x16.
- Holes (cut-outs) at least 1.6 wide; a rim of solid at least 1.5 between a hole and the silhouette edge; gaps between separate solid parts at least 1.5. Otherwise they close up at 16 px.

## Data format
Each group file `.icon-work/groups/<group>.py` defines:

```python
import sys; sys.path.insert(0, '.icon-work/tools')
from geom import stroke_outline as so, circle, ellipse, rellipse, smooth
ICONS = {
  'kebab-name': dict(label='Nome PT', body=[...], holes=[...], detail=[...], bars=[(d, 2.6), ...]),
}
```
- `body`: list of closed subpaths (absolute or relative SVG path strings) forming the solid silhouette. All body subpaths plus `holes` are joined into ONE path with fill-rule evenodd. So body subpaths must not overlap each other, and holes must lie fully inside the body and not overlap each other (overlaps toggle back to filled).
- `holes`: closed subpaths cut out of the body. For a cut-out line (a check, a clock hand, a crease) use `so([(x1,y1),(x2,y2),...], width)` which returns the closed outline of a round-capped polyline (width 1.6 to 2.3 for main cut-outs, 1.0 to 1.2 for small creases). `circle(cx,cy,r)`, `ellipse(cx,cy,rx,ry)`, `rellipse(cx,cy,rx,ry,deg)` give closed subpaths too. `smooth(points)` gives a closed rounded blob through points.
- `detail`: extra solid filled shapes that sit apart from the body (separated by a gap of 1.5+), e.g. a badge dot, sparkle, sound waves drawn as filled shapes.
- `bars`: stroked thick round lines `(path_d, 2.6)`. They paint in the same color, on top.
- No transforms. Coordinates with at most 2 decimals.

## Checking
1. `PYTHONIOENCODING=utf-8 python .icon-work/tools/solid.py json <group> && PYTHONIOENCODING=utf-8 python C:/Users/ResgatePC/.claude/skills/generate-icons/scripts/validate.py .icon-work/solid/icons-<group>.json` (must be 0 errors; it checks the live area).
2. `PYTHONIOENCODING=utf-8 python .icon-work/tools/solid.py board <group>` writes `.icon-work/solid/board-<group>.html` with the approved reference icons on top and yours below (96, 24, 16 px, light and dark). If you have the built-in browser tools (mcp__Claude_Browser__*), open it with `preview_start` using its file:/// URL in your own tab and take a screenshot; look at it critically and fix what reads badly at 16 px or looks off-family. If you cannot see it, reason carefully about coordinates.
3. Never copy paths from any icon library (Lucide, Heroicons, Phosphor, Material, Font Awesome, Tabler...). Draw your own geometry.
