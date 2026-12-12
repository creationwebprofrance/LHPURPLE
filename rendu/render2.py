import os
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
import re, os, sys, json
sys.path.insert(0, str(ROOT / "generateur")); sys.path.insert(0, str(ROOT / "rendu"))
from playwright.sync_api import sync_playwright
from PIL import Image
from imgs import BLOB
from content import PARTS, SCREENS, NEXT_STEPS

NM = str(ROOT / "rendu" / "node_modules") + "/"
PROJ = str(ROOT / "maquettes" / "project") + "/"
OUT = str(ROOT / "rendu" / "sortie") + "/"
os.makedirs(OUT, exist_ok=True)
css_files = ["@fontsource-variable/archivo/standard.css", "@fontsource-variable/bodoni-moda/standard.css", "@fontsource-variable/bodoni-moda/standard-italic.css",
             "@fontsource/jost/400.css", "@fontsource/jost/500.css", "@fontsource/jost/600.css", "@fontsource/jost/700.css",
             "@fontsource/instrument-serif/400.css", "@fontsource/instrument-serif/400-italic.css",
             "@fontsource/instrument-sans/400.css", "@fontsource/instrument-sans/500.css", "@fontsource/instrument-sans/600.css", "@fontsource/instrument-sans/700.css",
             "@fontsource/italiana/400.css"]
FONTS = ""
for f in css_files:
    d = os.path.dirname(NM + f)
    c = open(NM + f).read().replace("url(./", "url(" + Path(d).as_uri() + "/")
    FONTS += c.replace("'Archivo Variable'", "'Archivo'").replace("'Bodoni Moda Variable'", "'Bodoni Moda'") + "\n"
INV = {v: (ROOT / "images" / (k + ".jpg")).as_uri() for k, v in BLOB.items()}
INV[BLOB["lh-logo"]] = (ROOT / "logo" / "LH-PURPLE-logo-clair.png").as_uri()

MODELS = {
 "m2": dict(name="Modèle 2 · Luxe sombre", file="Modele 2 Luxe sombre", head="'Bodoni Moda', serif", body="Jost, sans-serif",
            ink="#141216", accent="#7B4FC0", soft="#EFE9F7", dark="#0B0A0C", cover="gen-cils-sombre", coverInk="#F2EEF4"),
 "m5": dict(name="Modèle 5 · Noir signature", file="Modele 5 Noir signature", head="'Instrument Serif', serif", body="'Instrument Sans', sans-serif",
            ink="#141216", accent="#7B4FC0", soft="#EFE9F7", dark="#0B0A0C", cover="gen-cils-sombre", coverInk="#F2EEF4"),
 "m3": dict(name="Modèle 3 · Doux & lumineux", file="Modele 3 Doux et lumineux", head="'Instrument Serif', serif", body="'Instrument Sans', sans-serif",
            ink="#2B2233", accent="#6E4BB5", soft="#EFE7F8", dark="#FBF7F2", cover="gen-portrait", coverInk="#2B2233"),
}
FORMATS = {"Téléphone": (390, 844, 2), "Tablette": (820, 1180, 2), "Ordinateur": (1440, 900, 1.5)}
ORDER = [s for p in PARTS for s in p[3]]

def static_html(src):
    body = src.split("<x-dc>", 1)[1].split("</x-dc>", 1)[0]
    helmet = re.search(r"<helmet>(.*?)</helmet>", body, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    helmet = re.sub(r"<link[^>]*>", "", helmet)
    for b, l in INV.items(): body = body.replace(b, l)
    return f"<!doctype html><html lang='fr'><head><meta charset='utf-8'><style>{FONTS}</style>{helmet}</head><body>{body}</body></html>"

def shoot(br, m, fmt):
    w, h, dpr = FORMATS[fmt]
    res = {}
    for s in ORDER:
        f = f"{m}-{s}.dc.html"
        tmp = OUT + f + ".html"
        open(tmp, "w").write(static_html(open(PROJ + f).read()))
        pg = br.new_page(viewport={"width": w, "height": h}, device_scale_factor=dpr)
        pg.goto(Path(tmp).as_uri()); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(250)
        png = OUT + f"{m}-{fmt}-{s}.png"
        pg.screenshot(path=png, full_page=True); pg.close()
        res[s] = png
    return res

# page geometry (mm)
PW, PH, M = 297, 210, 14
CH = PH - 2 * M - 12 - 9  # content height
TEXTW = 86
def slices(png, css_w, dpr, col_mm, n_first, n_next, full_mm_first, full_mm_next):
    """cut screenshot into column slices; returns list of pages, each a list of slice paths"""
    im = Image.open(png).convert("RGB")
    pages, y, idx, first = [], 0, 0, True
    while y < im.size[1] - 4:
        ncol = n_first if first else n_next
        cw = col_mm[0] if first else col_mm[1]
        slice_css = CH / cw * css_w
        sh = int(slice_css * dpr)
        cols = []
        for c in range(ncol):
            if y >= im.size[1] - 4: break
            part = im.crop((0, y, im.size[0], min(y + sh, im.size[1])))
            p = png.replace(".png", f"-s{idx}.jpg"); part.save(p, quality=84)
            cols.append((p, cw, part.size[1] / im.size[0] * cw)); y += sh; idx += 1
        pages.append(cols); first = False
    return pages

def build(m, fmt, shots):
    T = MODELS[m]; w, h, dpr = FORMATS[fmt]
    fw, nf, nw, nn = {"Téléphone": (80, 2, 80, 3), "Tablette": (176, 1, 130, 2), "Ordinateur": (176, 1, 269, 1)}[fmt]
    pages = []  # list of (kind, data)
    pages.append(("cover", None)); pages.append(("guide", None)); pages.append(("flow", None))
    screen_start = {}
    n = 0
    for pnum, ptitle, pdesc, items in PARTS:
        pages.append(("part", (pnum, ptitle, pdesc, items)))
        for s in items:
            n += 1
            sl = slices(shots[s], w, dpr, (fw, nw), nf, nn, 0, 0)
            screen_start[s] = len(pages) + 1
            for k, cols in enumerate(sl):
                pages.append(("screen", (s, n, k, len(sl), cols)))
    pages.append(("end", None))
    total = len(pages)
    css = f"""{FONTS}
@page {{ size: {PW}mm {PH}mm; margin: 0 }}
body {{ margin: 0; font-family: {T['body']}; color: {T['ink']}; }}
.page {{ width: {PW}mm; height: {PH}mm; box-sizing: border-box; padding: {M}mm; page-break-after: always; position: relative; overflow: hidden; background: #FFFFFF; display: flex; flex-direction: column }}
.hd {{ height: 12mm; display: flex; justify-content: space-between; align-items: flex-start; font-size: 8.5pt; color: #6A6070; letter-spacing: .02em }}
.ft {{ height: 9mm; margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; font-size: 8.5pt; color: #6A6070; border-top: .3mm solid #E5DDEB; padding-top: 2mm }}
h1, h2, h3 {{ font-family: {T['head']}; font-weight: 500; margin: 0 }}
.acc {{ color: {T['accent']} }}
.tag {{ display: inline-block; background: {T['soft']}; color: {T['accent']}; font-size: 8pt; font-weight: 600; padding: 1mm 2.5mm; border-radius: 3mm }}
ul {{ margin: 0; padding-left: 4.5mm }} li {{ margin: 0 0 1.3mm; font-size: 9.2pt; line-height: 1.35 }}
.lab {{ font-size: 7.5pt; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: {T['accent']}; margin: 3.5mm 0 1.2mm }}
.p {{ font-size: 9.5pt; line-height: 1.45; margin: 0 }}
.shot {{ display: block; box-shadow: 0 0 0 .3mm #DDD3E5; }}
"""
    def hf(label, i):
        return (f'<div class="hd"><span><strong style="color:{T["ink"]}">lhpurple.com</strong> · Maquettes · {T["name"]} · {fmt}</span><span>{label}</span></div>',
                f'<div class="ft"><span>LH-PURPLE · Jarry, Guadeloupe · Décembre 2026</span><span>Page {i} / {total}</span></div>')
    html = []
    for i, (kind, d) in enumerate(pages, 1):
        if kind == "cover":
            img = INV[BLOB[T["cover"]]]
            html.append(f'''<section class="page" style="padding: 0; flex-direction: row; background: {T['dark']}">
<div style="width: 55%; padding: 18mm 16mm; box-sizing: border-box; display: flex; flex-direction: column; color: {T['coverInk']}">
<img src="{INV[BLOB['ig-logo']]}" style="width: 22mm; height: 22mm; border-radius: 50%; object-fit: cover">
<div style="margin-top: auto"><div style="font-size: 9pt; letter-spacing: .3em; text-transform: uppercase; opacity: .8">LH-PURPLE · Lash Academy &amp; Pro</div>
<h1 style="font-size: 44pt; line-height: 1; margin: 5mm 0">Maquettes du site<br><i>lhpurple.com</i></h1>
<div style="font-size: 13pt">{T['name']} — version {fmt.lower()}</div>
<div style="font-size: 10pt; opacity: .8; margin-top: 8mm; line-height: 1.6">12 écrans · {total} pages<br>Réalisé d'après le cahier des charges v1.4 du 24 novembre 2026<br>Décembre 2026</div></div></div>
<img src="{img}" style="width: 45%; height: 100%; object-fit: cover"></section>''')
        elif kind == "guide":
            h_, f_ = hf("Sommaire", i)
            rows = ""
            for pnum, ptitle, pdesc, items in PARTS:
                rows += f'<div style="margin-bottom: 4mm; break-inside: avoid"><div class="lab">Partie {pnum}</div><h2 style="font-size: 15pt; margin-bottom: 1.5mm">{ptitle}</h2>'
                for s in items:
                    rows += f'<div style="display: flex; gap: 3mm; font-size: 9.5pt; padding: 1mm 0; border-bottom: .2mm dotted #D8CFE0"><span class="acc" style="width: 7mm; font-weight: 600">{ORDER.index(s)+1:02d}</span><span style="flex: 1">{SCREENS[s]["title"]}</span><span>p. {screen_start[s]}</span></div>'
                rows += '</div>'
            html.append(f'''<section class="page">{h_}<div style="display: flex; gap: 14mm; flex: 1; min-height: 0">
<div style="width: 95mm"><h1 style="font-size: 30pt; line-height: 1.05">Comment lire<br><i>ce document</i></h1>
<p class="p" style="margin-top: 5mm">Chaque écran a sa fiche : à gauche, à quoi il sert, ce qu'on y voit, les points du cahier des charges qu'il couvre et d'où vient la cliente. À droite, la maquette. Les écrans longs se lisent en colonnes, de gauche à droite, puis sur la page suivante.</p>
<div class="lab">Légende</div>
<p class="p"><span class="tag">[CROCHETS]</span> information à fournir par LH-PURPLE (acompte, dates, prix…).</p>
<p class="p" style="margin-top: 2mm"><span class="tag">Photo Instagram</span> visuels réels du compte @lhpurple.lashesandbrows.</p>
<p class="p" style="margin-top: 2mm"><span class="tag">Photo d'illustration</span> images générées en attendant les photos de Laurence.</p>
<div class="lab">Formats</div><p class="p">Le même site existe en version téléphone, tablette et ordinateur. Ce document montre la version <strong>{fmt.lower()}</strong>.</p></div>
<div style="flex: 1; columns: 2; column-gap: 10mm">{rows}</div></div>{f_}</section>''')
        elif kind == "flow":
            h_, f_ = hf("Le parcours", i)
            def box(s):
                return f'<div style="background: {T["soft"]}; border-radius: 2mm; padding: 2.5mm 3mm; font-size: 9pt; min-width: 30mm"><span class="acc" style="font-weight: 700">{ORDER.index(s)+1:02d}</span> {SCREENS[s]["title"]}</div>'
            arrow = '<span class="acc" style="font-size: 14pt; padding: 0 1.5mm">→</span>'
            lanes = ""
            for pnum, ptitle, pdesc, items in PARTS:
                lanes += f'<div style="display: flex; align-items: center; gap: 4mm; margin-bottom: 7mm"><div style="width: 45mm"><div class="lab" style="margin: 0">Partie {pnum}</div><div style="font-size: 11pt; font-weight: 600">{ptitle}</div></div><div style="display: flex; align-items: center; flex-wrap: wrap; gap: 1mm">{arrow.join(box(s) for s in items)}</div></div>'
            html.append(f'''<section class="page">{h_}<h1 style="font-size: 28pt">Le parcours <i>en un coup d'œil</i></h1>
<p class="p" style="margin: 3mm 0 9mm; max-width: 200mm">Les 12 écrans sont regroupés en 4 parties. Les trois premières sont publiques ; la quatrième est réservée à Laurence et à l'équipe, avec double authentification.</p>{lanes}{f_}</section>''')
        elif kind == "part":
            pnum, ptitle, pdesc, items = d
            h_, f_ = hf(f"Partie {pnum}", i)
            lst = "".join(f'<div style="font-size: 11pt; padding: 1.5mm 0">{ORDER.index(s)+1:02d} · {SCREENS[s]["title"]} <span style="color:#6A6070">— p. {screen_start[s]}</span></div>' for s in items)
            html.append(f'''<section class="page" style="background: {T['soft']}">{h_}<div style="margin: auto 0; max-width: 170mm"><div class="lab" style="font-size: 10pt">Partie {pnum}</div>
<h1 style="font-size: 46pt; line-height: 1">{ptitle}</h1><p class="p" style="font-size: 12pt; margin: 5mm 0 7mm">{pdesc}</p>{lst}</div>{f_}</section>''')
        elif kind == "screen":
            s, num, k, nk, cols = d
            S = SCREENS[s]
            h_, f_ = hf(f"Écran {num:02d} / 12" + (f" · suite {k+1}/{nk}" if nk > 1 else ""), i)
            imgs = "".join(f'<div style="display: flex; flex-direction: column; gap: 1.5mm"><img class="shot" src="{Path(p).as_uri()}" style="width: {cw}mm"></div>' for p, cw, hh in cols)
            cont = ("La maquette continue page " + str(i+1) + " →") if k < nk-1 else ""
            more = f'<div style="font-size: 8pt; color: #6A6070; margin-top: 2mm">{cont}</div>'
            if k == 0:
                txt = f'''<div style="width: {TEXTW}mm; flex-shrink: 0; padding-right: 6mm; box-sizing: border-box">
<div class="tag">Écran {num:02d} / 12</div><h2 style="font-size: 21pt; line-height: 1.05; margin: 3mm 0 0">{S['title']}</h2>
<div class="lab">Objectif</div><p class="p">{S['goal']}</p>
<div class="lab">Ce qu'on y voit</div><ul>{''.join(f'<li>{x}</li>' for x in S['see'])}</ul>
<div class="lab">Cahier des charges</div><p class="p" style="font-size: 8.8pt">{S['cdc']}</p>
<div class="lab">Parcours</div><p class="p" style="font-size: 8.8pt">Arrive de : {S['prev']}<br>Mène vers : {S['next']}</p>
<div class="lab">À fournir</div><p class="p" style="font-size: 8.8pt">{S['todo']}</p>{more}</div>'''
            else:
                txt = f'<div style="width: 0"></div>'
                h_ = h_.replace(f"Écran {num:02d}", f"Écran {num:02d} · {S['title']}")
            html.append(f'''<section class="page">{h_}<div style="display: flex; flex: 1; min-height: 0">{txt}<div style="flex: 1; display: flex; gap: 7mm; justify-content: center; align-items: flex-start">{imgs}</div></div>{f_}</section>''')
        elif kind == "end":
            h_, f_ = hf("Prochaines étapes", i)
            html.append(f'''<section class="page">{h_}<div style="display: flex; gap: 14mm; flex: 1">
<div style="flex: 1"><h1 style="font-size: 32pt; line-height: 1.05">Prochaines <i>étapes</i></h1><ol style="margin: 8mm 0 0; padding-left: 6mm">{''.join(f'<li style="font-size: 11.5pt; margin-bottom: 3.5mm; line-height: 1.4">{x}</li>' for x in NEXT_STEPS)}</ol></div>
<div style="width: 95mm; display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; align-content: start">
<img src="{INV[BLOB['ig-studio-neon']]}" style="width: 100%; height: 70mm; object-fit: cover; border-radius: 2mm">
<img src="{INV[BLOB['ig-laurence']]}" style="width: 100%; height: 70mm; object-fit: cover; border-radius: 2mm">
<p class="p" style="grid-column: span 2; font-size: 8.5pt; color: #6A6070">Photos tirées du compte Instagram @lhpurple.lashesandbrows.</p></div></div>{f_}</section>''')
    doc = f"<!doctype html><html lang='fr'><head><meta charset='utf-8'><style>{css}</style></head><body>{''.join(html)}</body></html>"
    path = OUT + f"doc-{m}-{fmt}.html"
    open(path, "w").write(doc)
    return path, total

with sync_playwright() as p:
    br = p.chromium.launch(**({"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}), args=["--allow-file-access-from-files"])
    for m in (sys.argv[1:] or ["m2", "m3"]):
        for fmt in FORMATS:
            shots = shoot(br, m, fmt)
            path, total = build(m, fmt, shots)
            pg = br.new_page(); pg.goto(Path(path).as_uri()); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500)
            pdf = OUT + f"LH-PURPLE - {MODELS[m]['file']} - {fmt.replace('é','e')}.pdf"
            pg.pdf(path=pdf, width=f"{PW}mm", height=f"{PH}mm", print_background=True); pg.close()
            print(pdf, total, "pages", os.path.getsize(pdf)//1024, "Ko")
    br.close()
