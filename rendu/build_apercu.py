"""Construit un site d'aperçu statique d'un modèle (pour Vercel) dans apercu/.
Usage : python rendu/build_apercu.py m5   (après gen5.py ; les vignettes viennent de render2.py si présent)
Puis : cd apercu ; npx vercel deploy --prod
Les écrans ne sont pas modifiés : seuls les chemins d'images et les liens entre écrans sont réécrits."""
import re, sys, shutil, html, json
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "generateur")); sys.path.insert(0, str(ROOT / "rendu"))
from imgs import BLOB
from content import PARTS, SCREENS

m = sys.argv[1] if len(sys.argv) > 1 else "m5"
PROJ = ROOT / "maquettes" / "project"
SORTIE = ROOT / "rendu" / "sortie"
OUT = ROOT / "apercu"
ADMIN = {"agenda", "caisse", "gestion"}
NOMS = {"m5": "Modèle 5 · Noir signature"}

OUT.mkdir(exist_ok=True)
for p in OUT.iterdir():  # on garde .vercel/ (lien avec le projet Vercel)
    if p.name != ".vercel": shutil.rmtree(p) if p.is_dir() else p.unlink()
(OUT / "img").mkdir(); (OUT / "ecrans").mkdir(); (OUT / "vignettes").mkdir()

# images : /_blob/... -> ../img/<nom>
REMP = {}
for nom, blob in BLOB.items():
    src = ROOT / "logo" / "LH-PURPLE-logo-clair.png" if nom == "lh-logo" else ROOT / "images" / (nom + ".jpg")
    shutil.copy(src, OUT / "img" / src.name)
    REMP[blob] = "../img/" + src.name

PILL = ("<a href='../voir.html?e={s}' target='_top' class='apercu-retour' style='position:fixed;left:12px;bottom:12px;z-index:9999;"
        "font:500 12px/1 system-ui,sans-serif;color:#F2EEF4;background:rgba(11,10,12,.82);border:1px solid #3a3440;"
        "padding:9px 12px;border-radius:999px;text-decoration:none;backdrop-filter:blur(6px)'>Aperçu ↩</a>"
        "<script>if(window.self!==window.top)document.querySelector('.apercu-retour').remove()</script>")

def ecran(s):
    src = (PROJ / f"{m}-{s}.dc.html").read_text(encoding="utf-8")
    body = src.split("<x-dc>", 1)[1].split("</x-dc>", 1)[0]
    helmet = re.search(r"<helmet>(.*?)</helmet>", body, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    for b, l in REMP.items(): body = body.replace(b, l)
    body = re.sub(rf'href="{m}-([a-z]+)\.dc\.html"', r'href="\1.html"', body)
    titre = SCREENS[s]["title"]
    return (f"<!doctype html><html lang='fr'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
            f"<meta name='robots' content='noindex,nofollow'><title>{html.escape(titre)} · LH-PURPLE (maquette)</title>{helmet}</head>"
            f"<body>{body}{PILL.format(s=s)}</body></html>")

ORDRE = [s for p in PARTS for s in p[3]]
for s in ORDRE:
    (OUT / "ecrans" / f"{s}.html").write_text(ecran(s), encoding="utf-8")
    fmt = "Tablette" if s in ADMIN else "Téléphone"
    png = SORTIE / f"{m}-{fmt}-{s}.png"
    if png.exists():
        im = Image.open(png).convert("RGB")
        w = im.size[0]; im = im.crop((0, 0, w, min(im.size[1], int(w * (1.25 if s in ADMIN else 1.6)))))
        im.thumbnail((520, 900)); im.save(OUT / "vignettes" / f"{s}.jpg", quality=80)

HEAD = ("<meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><meta name='robots' content='noindex,nofollow'>"
        "<link href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&family=Italiana&display=swap' rel='stylesheet'>"
        "<style>:root{--bg:#0B0A0C;--s1:#151317;--s2:#1D1A20;--t:#F2EEF4;--t2:#A9A2B0;--a:#A77BE0}"
        "*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--t);font-family:'Instrument Sans',sans-serif}"
        "a{color:inherit}h1,h2{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;margin:0}</style>")

# page d'accueil : sommaire par parcours
cartes = ""
for num, titre, intro, slugs in PARTS:
    items = ""
    for s in slugs:
        n = ORDRE.index(s) + 1
        vign = f"<img src='vignettes/{s}.jpg' alt='' loading='lazy'>" if (OUT / "vignettes" / f"{s}.jpg").exists() else ""
        items += (f"<a class='c' href='voir.html?e={s}'><div class='v'>{vign}</div><div class='n'>{n:02d}</div>"
                  f"<div class='ti'>{html.escape(SCREENS[s]['title'])}</div><p>{html.escape(SCREENS[s]['goal'])}</p></a>")
    cartes += f"<section><h2>{num}. {html.escape(titre)}</h2><p class='in'>{html.escape(intro)}</p><div class='grid'>{items}</div></section>"
index = (f"<!doctype html><html lang='fr'><head>{HEAD}<title>LH-PURPLE · aperçu des maquettes</title><style>"
         ".w{max-width:1200px;margin:0 auto;padding:40px 24px 80px}header{display:flex;align-items:center;gap:20px;margin-bottom:12px}"
         "header img{height:64px}h1{font-size:clamp(34px,6vw,56px);line-height:1.05}.sub{color:var(--t2);margin:6px 0 40px;max-width:680px;line-height:1.5}"
         "section{margin-top:48px}h2{font-size:32px}.in{color:var(--t2);margin:6px 0 20px}"
         ".grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}"
         ".c{display:block;text-decoration:none;background:var(--s1);border:1px solid var(--s2);border-radius:14px;overflow:hidden;transition:border-color .2s}"
         ".c:hover{border-color:var(--a)}.v{aspect-ratio:5/6;overflow:hidden;background:var(--s2)}.v img{width:100%;display:block}"
         ".n{color:var(--a);font-size:12px;letter-spacing:.08em;padding:14px 16px 0}.ti{font-family:'Instrument Serif',serif;font-style:italic;font-size:24px;padding:2px 16px 0}"
         ".c p{color:var(--t2);font-size:13px;line-height:1.45;margin:6px 16px 16px}footer{color:var(--t2);font-size:13px;margin-top:64px}</style></head><body><div class='w'>"
         "<header><img src='img/LH-PURPLE-logo-clair.png' alt='LH-PURPLE'></header>"
         f"<h1>Maquettes lhpurple.com</h1><p class='sub'>{NOMS.get(m, m)} — 12 écrans. Choisissez un écran, puis basculez entre téléphone, tablette et ordinateur. "
         "Aperçu de travail : les photos « gen » sont provisoires et rien n'est fonctionnel (réservation, paiement…).</p>"
         f"{cartes}<footer>Aperçu non public — LH-PURPLE, Jarry, Guadeloupe.</footer></div></body></html>")
(OUT / "index.html").write_text(index, encoding="utf-8")

# visionneuse : l'écran dans un cadre à la largeur de l'appareil
liste = ",".join(json.dumps([s, SCREENS[s]['title'], '1' if s in ADMIN else '0'], ensure_ascii=False) for s in ORDRE)
voir = (f"<!doctype html><html lang='fr'><head>{HEAD}<title>LH-PURPLE · aperçu</title><style>"
        "html,body{height:100%}body{display:flex;flex-direction:column}"
        ".bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 16px;background:var(--s1);border-bottom:1px solid var(--s2)}"
        ".bar a.h{text-decoration:none;font-family:'Italiana',serif;font-size:20px;margin-right:8px}"
        "select,button{font:inherit;font-size:14px;color:var(--t);background:var(--s2);border:1px solid #2c2731;border-radius:999px;padding:8px 14px;cursor:pointer}"
        "button.on{background:var(--a);border-color:var(--a);color:#0B0A0C}.sp{flex:1}.bar .x{color:var(--t2);font-size:13px;text-decoration:none}"
        ".stage{flex:1;overflow:auto;display:flex;justify-content:center;padding:20px 12px;background:#060507}"
        "iframe{border:1px solid var(--s2);border-radius:18px;background:var(--bg);height:100%;min-height:600px;max-width:100%;transition:width .25s}"
        "@media (max-width:600px){.stage{padding:0}iframe{border:0;border-radius:0}.dev{display:none}}</style></head><body>"
        "<div class='bar'><a class='h' href='index.html'>LH-PURPLE</a><select id='sel'></select>"
        "<span class='dev'><button data-w='390'>Téléphone</button> <button data-w='820'>Tablette</button> <button data-w='1440'>Ordinateur</button></span>"
        "<span class='sp'></span><a class='x' id='plein' target='_blank'>Plein écran ↗</a><a class='x' href='index.html'>Sommaire</a></div>"
        "<div class='stage'><iframe id='f' title='Écran'></iframe></div><script>"
        f"const E=[{liste}];const q=new URLSearchParams(location.search);let e=q.get('e')||'accueil';"
        "const sel=document.getElementById('sel'),f=document.getElementById('f'),B=[...document.querySelectorAll('[data-w]')];"
        "E.forEach(([s,t],i)=>sel.add(new Option(String(i+1).padStart(2,'0')+' · '+t,s)));"
        "function largeur(w){f.style.width=w+'px';B.forEach(b=>b.classList.toggle('on',b.dataset.w==w))}"
        "function aller(s,push){e=s;sel.value=s;f.src='ecrans/'+s+'.html';document.getElementById('plein').href='ecrans/'+s+'.html';"
        "const adm=E.find(x=>x[0]==s)[2]=='1';if(!q.get('w'))largeur(adm?820:390);if(push)history.replaceState(null,'','?e='+s)}"
        "sel.onchange=()=>aller(sel.value,true);B.forEach(b=>b.onclick=()=>{q.set('w',b.dataset.w);largeur(b.dataset.w)});"
        "f.onload=()=>{try{const p=f.contentWindow.location.pathname.split('/').pop().replace('.html','');if(p&&p!=e){e=p;sel.value=p;history.replaceState(null,'','?e='+p)}}catch(_){}};"
        "aller(e);if(q.get('w'))largeur(q.get('w'));</script></body></html>")
(OUT / "voir.html").write_text(voir, encoding="utf-8")
(OUT / "vercel.json").write_text('{"headers":[{"source":"/(.*)","headers":[{"key":"X-Robots-Tag","value":"noindex, nofollow"}]}]}\n', encoding="utf-8")
(OUT / ".vercelignore").write_text(".env*\n.vercel\n", encoding="utf-8")
print("OK", OUT, len(ORDRE), "écrans")
