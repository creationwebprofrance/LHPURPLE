from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
import json, sys
sys.path.insert(0, '.')
from themes import THEMES
from gen_defs import PUB, ADM
OUT = str(ROOT / 'maquettes' / 'project') + '/'
cv = json.load(open(OUT + 'canvas.json'))
k = "m5"; t = THEMES[k]; files = []
maxh = max(h for *_, h in PUB)
for i, (slug, title, fn, h) in enumerate(PUB):
    f = f'{k}-{slug}.dc.html'; open(OUT + f, 'w').write(fn(t)); files.append(f)
    cv["boards"][f] = {"x": i * 470, "y": 0, "w": 390, "h": h, "title": title, "page": k, "is_interactive": True}
for i, (slug, title, fn, h) in enumerate(ADM):
    f = f'{k}-{slug}.dc.html'; open(OUT + f, 'w').write(fn(t)); files.append(f)
    cv["boards"][f] = {"x": i * 1260, "y": maxh + 360, "w": 1180, "h": h, "title": title, "page": k, "is_interactive": True}
cv["notes"]["tm5"] = {"x": 0, "y": -300, "text": "Modèle 5 · Noir signature · site public (téléphone)", "kind": "title1", "maxW": 4150, "page": k}
cv["notes"]["am5"] = {"x": 0, "y": maxh + 60, "text": "Administration (tablette)", "kind": "title1", "maxW": 3700, "page": k}
cv["pages"] = [p for p in cv["pages"] if p["id"] != k]
cv["pages"].insert(0, {"id": k, "name": "5 · Noir signature (nouveau)"})
for p in cv["pages"]:
    if p["id"] in ("m2", "m3"): p["name"] = p["name"].split(" (")[0] + " (jet 1)"
cv["launch"] = {"view": "canvas", "page": k}
cv["order"] = [b for b in cv["order"] if not b.startswith("m5-")] + files
json.dump(cv, open(OUT + 'canvas.json', 'w'), ensure_ascii=False)
print(files)
