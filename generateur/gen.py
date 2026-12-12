from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
import json, sys
sys.path.insert(0, '.')
from themes import THEMES
import screens_public as P, screens_admin as A
OUT = str(ROOT / 'maquettes' / 'project') + '/'
PUB = [("accueil", "01 · Accueil", P.s_accueil, 4450), ("prestations", "02 · Prestations, tarifs & FAQ", P.s_prestations, 1820),
       ("reserver", "03 · Réservation & liste d’attente", P.s_reserver, 1120), ("paiement", "04 · Paiement & confirmations", P.s_paiement, 1220),
       ("espace", "05 · Espace cliente", P.s_espace, 1440), ("consentement", "06 · Consentement semi-permanent", P.s_consent, 1460),
       ("formations", "07 · Académie & inscription", P.s_formations, 1860), ("stagiaire", "08 · Portail stagiaire & cours en ligne", P.s_stagiaire, 1560),
       ("boutique", "09 · Boutique & panier", P.s_boutique, 1580)]
ADM = [("agenda", "10 · Agenda équipe & fiche cliente", A.a_agenda, 820), ("caisse", "11 · Caisse, rapports & comptabilité", A.a_caisse, 780),
       ("gestion", "12 · Stock, promos, campagnes & accès", A.a_gestion, 840)]
cv = json.load(open(OUT + 'canvas.json'))
for b in ["Main.dc.html", "Reservation.dc.html", "Formations.dc.html", "Admin.dc.html"]:
    cv["boards"][b]["page"] = "old"
cv["pages"] = [{"id": k, "name": t["name"]} for k, t in THEMES.items()] + [{"id": "old", "name": "Premiers jets"}]
cv["launch"] = {"view": "canvas", "page": "m1"}
cv["notes"]["titre"]["page"] = "old"
files = []
for k, t in THEMES.items():
    maxh = max(h for *_, h in PUB)
    for i, (slug, title, fn, h) in enumerate(PUB):
        f = f'{k}-{slug}.dc.html'
        open(OUT + f, 'w').write(fn(t)); files.append(f)
        cv["boards"][f] = {"x": i * 470, "y": 0, "w": 390, "h": h, "title": title, "page": k, "is_interactive": True}
    for i, (slug, title, fn, h) in enumerate(ADM):
        f = f'{k}-{slug}.dc.html'
        open(OUT + f, 'w').write(fn(t)); files.append(f)
        cv["boards"][f] = {"x": i * 1260, "y": maxh + 360, "w": 1180, "h": h, "title": title, "page": k, "is_interactive": True}
    cv["notes"][f"t{k}"] = {"x": 0, "y": -300, "text": "Modèle " + t["name"] + " · site public (téléphone)", "kind": "title1", "maxW": 4150, "page": k}
    cv["notes"][f"a{k}"] = {"x": 0, "y": maxh + 60, "text": "Administration (tablette)", "kind": "title1", "maxW": 3700, "page": k}
# modèles écartés : m1 et m4 sur une page à part
for f, bd in cv["boards"].items():
    if f.startswith("m1-"): bd["page"] = "ecartes"
    if f.startswith("m4-"): bd["page"] = "ecartes"; bd["y"] = bd["y"] + 5200
for nid in ["tm1", "am1", "tm4", "am4"]:
    cv["notes"][nid]["page"] = "ecartes"
    if nid.endswith("m4"): cv["notes"][nid]["y"] += 5200
cv["pages"] = [{"id": "m2", "name": "2 · Luxe sombre"}, {"id": "m3", "name": "3 · Doux & lumineux"}, {"id": "ecartes", "name": "Écartés (1 et 4)"}, {"id": "old", "name": "Premiers jets"}]
cv["launch"] = {"view": "canvas", "page": "m2"}
cv["order"] = [b for b in cv["order"] if b in ("Main.dc.html","Reservation.dc.html","Formations.dc.html","Admin.dc.html")] + files
json.dump(cv, open(OUT + 'canvas.json', 'w'), ensure_ascii=False)
print(len(files), "files")
