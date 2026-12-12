# Briques communes, stylées par thème
import html

def S(t):
    return t.get('base', t['key'])

def esc(s):
    return html.escape(s, quote=False)

def page(t, title, w, h, inner, root_extra=""):
    from imgs import SRC
    inner = inner.replace('__LOGO__', SRC['lh-logo'])
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{esc(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?{t["fonts"]}&display=swap" rel="stylesheet">
<style>
body{{margin:0;background:{t["bg"]}}}
a{{color:{t["ink"]}}}a:hover{{color:{t["muted"]}}}
.wrap{{max-width:1200px;margin:0 auto;width:100%;box-sizing:border-box}}
.g{{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}}
.scr{{display:flex;gap:12px;overflow-x:auto;padding-bottom:6px}}
.gal,.pg{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
.navd{{display:none!important}}.narrow{{max-width:760px;margin:0 auto;width:100%;box-sizing:border-box}}
.shell{{display:flex;flex-wrap:wrap}}.side{{width:210px;flex-direction:column}}
@media (min-width:700px){{:root{{--hs:1.12}}.g2,.g3,.split{{grid-template-columns:repeat(2,minmax(0,1fr))}}
.scr{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}}.gal,.pg{{grid-template-columns:repeat(3,minmax(0,1fr))}}
.px{{padding-left:36px!important;padding-right:36px!important}}.navd{{display:flex!important}}.navm{{display:none!important}}}}
@media (min-width:1100px){{:root{{--hs:1.3}}.g3{{grid-template-columns:repeat(3,minmax(0,1fr))}}.split{{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:48px}}
.gal{{grid-template-columns:repeat(4,minmax(0,1fr))}}.px{{padding-left:56px!important;padding-right:56px!important}}}}
@media (max-width:699px){{.side{{width:100%!important;flex-direction:row!important;overflow-x:auto;align-items:center}}.side .sfoot{{display:none}}}}
</style>
</helmet>
<div style="width: 100%; min-height: 100vh; box-sizing: border-box; background: {t["bg"]}; color: {t["ink"]}; font-family: {t["body"]}; {root_extra}">
{inner}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

def H(t, size, text, tag="h2", extra=""):
    txt = text.upper() if t["upper"] else text
    if t.get("italicTail") and "<br>" in txt:
        head_, tail = txt.rsplit("<br>", 1)
        txt = head_ + "<br><i>" + tail + "</i>"
    lh = 0.95 if S(t) in ("m1", "m4") else 1.05
    if S(t) == "m4":
        size = int(size * 1.1)
    return f'<{tag} style="margin: 0; {t["head"]} font-size: calc({size}px * var(--hs, 1)); line-height: {lh}; {extra}">{txt}</{tag}>'

def lbl(t, text, extra=""):
    return f'<p style="margin: 0; font-size: 12px; font-weight: 600; color: {t["muted"]}; letter-spacing: 0.02em; {extra}">{esc(text)}</p>'

def btn(t, label, href="#", kind="primary", full=False, extra=""):
    w = "width: 100%; box-sizing: border-box; justify-content: center;" if full else ""
    rad = f"border-radius: {t['br']}px;"
    if kind == "primary":
        sty = f"background: {t['primary']}; color: {t['primaryInk']};"
        if S(t) == "m4":
            sty += " border: 2px solid #0A0A0A; box-shadow: 3px 3px 0 #0A0A0A;"
    elif kind == "ghost":
        sty = f"border: 1px solid {t['line'] if S(t)!='m3' else t['primary']}; color: {t['ink'] if S(t)!='m3' else t['primary']};"
        if S(t) == "m4":
            sty = "border: 2px solid #0A0A0A; color: #0A0A0A; background: #FFFFFF;"
    else:  # accent
        sty = f"background: {t['accent']}; color: {t['accentInk']};"
        if S(t) == "m4":
            sty += " border: 2px solid #0A0A0A;"
    return f'<a href="{href}" style="display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 20px; {w} {rad} {sty} font-weight: 600; font-size: 15px; text-decoration: none; {extra}">{esc(label)}</a>'

def chip(t, label, on=False):
    if S(t) == "m1":
        sty = f"border: 0; border-bottom: 2px solid {'#0E0E10' if on else 'transparent'}; background: none; padding: 0; font-weight: {700 if on else 400};"
    elif S(t) == "m4":
        sty = f"border: 2px solid #0A0A0A; border-radius: 999px; padding: 0 14px; background: {'#0A0A0A' if on else '#FFFFFF'}; color: {'#D8FF5C' if on else '#0A0A0A'}; font-weight: 600;"
    elif S(t) == "m2":
        sty = f"border: 1px solid {'#A77BE0' if on else '#3A3540'}; border-radius: 2px; padding: 0 14px; background: {'#A77BE0' if on else 'transparent'}; color: {'#0B0A0C' if on else '#F2EEF4'}; font-weight: 500;"
    else:
        sty = f"border: 0; border-radius: 999px; padding: 0 16px; background: {'#6E4BB5' if on else '#FFFFFF'}; color: {'#FFFFFF' if on else '#2B2233'}; font-weight: 500; box-shadow: 0 0 0 1px #E4DAEC;"
    col = "" if S(t) in ("m4", "m2", "m3") else f"color: {t['ink']};"
    return f'<button type="button" aria-pressed="{str(on).lower()}" style="flex-shrink: 0; min-height: 40px; font-family: {t["body"]}; font-size: 14px; cursor: pointer; {col} {sty}">{esc(label)}</button>'

def chips(t, labels, on=0, gap=8):
    inner = "".join(chip(t, l, i == on) for i, l in enumerate(labels))
    g = 20 if S(t) == "m1" else gap
    return f'<div style="display: flex; gap: {g}px; overflow-x: auto; padding: 2px 4px 6px 2px">{inner}</div>'

def ph(t, label, h, i=0, extra="", w="100%", img=None, pos="center"):
    if img:
        from imgs import SRC
        border = "border: 2px solid #0A0A0A;" if S(t) == "m4" else ""
        return f'<img src="{SRC[img]}" alt="{esc(label)}" style="display: block; width: {w}; height: {h}px; box-sizing: border-box; object-fit: cover; object-position: {pos}; border-radius: {t["r"]}px; {border} {extra}">'
    bg, ink = t["ph"][i % len(t["ph"])]
    rad = t["r"]
    border = "border: 2px solid #0A0A0A;" if S(t) == "m4" else ""
    return f'<div role="img" aria-label="Emplacement photo : {esc(label)}" style="width: {w}; height: {h}px; box-sizing: border-box; background: {bg}; color: {ink}; border-radius: {rad}px; {border} display: flex; align-items: flex-end; padding: 12px; font-size: 12px; {extra}">Photo — {esc(label)}</div>'

def card(t, inner, extra=""):
    return f'<div style="{t["card"]} {extra}">{inner}</div>'

def row(left, right, extra=""):
    return f'<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px; {extra}">{left}{right}</div>'

def topbar(t, back=None, title=None, right_label="Réserver", right_href="m-reserver"):
    k = S(t)
    bb = f"border-bottom: 1px solid {t['line']};" if k in ("m1",) else (f"border-bottom: 1px solid {t['soft']};" if k == "m2" else ("border-bottom: 2px solid #0A0A0A; background: #FFFFFF;" if k == "m4" else ""))
    left = (f'<a href="{back}" aria-label="Retour" style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: {t["ink"]}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg></a>'
            if back else f'<button type="button" aria-label="Menu" style="width: 44px; height: 44px; border: 0; background: none; color: {t["ink"]}; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg></button>')
    mid = f'<span style="font-weight: 600; font-size: 15px">{esc(title)}</span>' if title else t["logo"]
    rt = f'<a href="{t["key"]}-{right_href.split("-",1)[1]}.dc.html" style="font-size: 14px; font-weight: 600; min-height: 44px; display: flex; align-items: center; padding: 0 4px; text-decoration: none">{esc(right_label)}</a>' if right_label else '<span style="width: 44px"></span>'
    nav = "".join(f'<a href="{t["key"]}-{s}.dc.html" style="font-size: 14px; text-decoration: none; min-height: 44px; display: flex; align-items: center">{n}</a>' for n, s in [("Prestations", "prestations"), ("Académie", "formations"), ("Boutique", "boutique"), ("Mon espace", "espace")])
    left = left.replace('<button type="button" aria-label="Menu"', '<button type="button" class="navm" aria-label="Menu"')
    return f'<header style="{bb}"><div class="wrap" style="display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 6px 10px; min-height: 56px">{left}{mid}<nav class="navd" aria-label="Navigation principale" style="gap: 24px; margin-left: auto">{nav}</nav>{rt}</div></header>'

def section(inner, pad="28px 18px", gap=16, extra="", cls="px"):
    return f'<section class="{cls}" style="padding: {pad}; display: flex; flex-direction: column; gap: {gap}px; {extra}">{inner}</section>'

def badge(text, kind):
    m = {"red": ("#FDE7E5", "#912018", "#F3B4AE"), "orange": ("#FDEBD5", "#8A4300", "#F2C08A"),
         "green": ("#DDF1E2", "#1A5F30", "#A9D8B6"), "violet": ("#EFE7FD", "#4B2A99", "#D3C2F5"),
         "grey": ("#ECEAEE", "#3D3842", "#D9D5DE"), "amber": ("#FBEFD2", "#6B4600", "#EBCB80")}[kind]
    return f'<span style="display: inline-block; background: {m[0]}; color: {m[1]}; border: 1px solid {m[2]}; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; white-space: nowrap">{esc(text)}</span>'

def L(t, name):
    return f'{t["key"]}-{name}.dc.html'
