import json, os
# Pet faces: front-facing outline heads, drawn in ChatGPT from the brief in
# .icon-work/trace/, vectorized with .icon-work/trace/trace.py (outline thickened to the
# set's weight, fitted to the 24 grid). Filled evenodd paths, one color.
_T = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'trace', 'pets-traced.json'), encoding='utf-8'))
ICONS = {k: dict(label=v['label'], body=[v['d']]) for k, v in _T.items()}
