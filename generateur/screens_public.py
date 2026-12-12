from kit import *
from imgs import SRC

SERV = {
 "Lashes": [("Extensions naturelles", "1h30", "55 €"), ("Pose mixte", "1h30", "75 €"), ("Volume russe", "1h30", "90 €"),
            ("Mega volume russe", "2h", "100 €"), ("Wispy / Kim K", "2h", "110 €"), ("Rehaussement de cils", "1h", "55 €"),
            ("Remplissage cil à cil ou mixte (−3 sem.)", "1h–1h30", "50 €"), ("Dépose", "30 min", "10 €")],
 "Brows": [("Brow lift", "1h", "50 €"), ("Épilation pince + teinture", "30 min", "25 €"), ("Teinture sourcils", "30 min", "15 €"), ("Épilation à la pince", "30 min", "10 €")],
 "Semi-permanent": [("Microblading", "2h", "220 €"), ("Microshading", "2h", "250 €"), ("Eye-liner", "2h", "170 €"), ("Ras de cils", "1h30", "150 €"), ("Cover ancien tracé", "2h30", "300 €")],
}
REVIEWS = [("Une prestation maîtrisée, des conseils et explications précis pour me guider en tant que cliente.", "Tatiana L.", "19 septembre"),
           ("Très bon accueil, lieu propre. Travail sérieux et résultats magnifiques.", "Valerie H.", "9 septembre")]

SOFT_NAME = "font-family: 'Instrument Serif', serif; font-style: italic; font-size: 19px;"
SOFT_PRICE = "font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; font-size: 20px;"

def divider(t):
    return f'<div style="height: 1px; background: {t["soft"] if S(t)!="m1" else "#0E0E10"}"></div>'

def price_rows(t, items):
    out = ""
    for n, d, p in items:
        out += f'<a href="{L(t,"reserver")}" style="display: flex; gap: 10px; align-items: baseline; padding: 13px 0; border-bottom: 1px solid {t["soft"]}; text-decoration: none"><span style="flex: 1; font-size: 15px; {SOFT_NAME if t.get("softItalic") else ""}">{esc(n)}</span><span style="font-size: 12px; color: {t["muted"]}">{d}</span><span style="width: 56px; text-align: right; font-weight: 700; font-size: 15px; {SOFT_PRICE if t.get("softItalic") else ""}">{p}</span></a>'
    return out

def hero(t):
    k = t["hero"]
    ctas = f'<div style="display: flex; flex-direction: column; gap: 10px; max-width: 440px; width: 100%">{btn(t, "Réserver une prestation →", L(t,"reserver"), full=True)}{btn(t, "Voir les formations", L(t,"formations"), "ghost", full=True)}</div>'
    if k == "editorial":
        return section(H(t, 58, "Le regard,<br>sur mesure.", "h1") +
            f'<p style="margin: 0; font-size: 16px; line-height: 1.5">Extensions de cils, sourcils et maquillage semi-permanent à Jarry. Formations et produits pro.</p>' +
            ph(t, "pose Wispy, gros plan", 300) + ctas, "24px 18px 28px", 18)
    if k == "cinema":
        return (f'<div style="position: relative; height: calc(520px * var(--hs, 1)); background: #241F29; overflow: hidden">'
                f'<img src="{SRC["gen-cils-sombre"]}" alt="Regard avec extensions de cils volume" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 35%">'
                f'<div style="position: absolute; left: 0; right: 0; bottom: 0; padding: 24px 18px; background: #0B0A0C"><div class="wrap px" style="display: flex; flex-direction: column; gap: 12px">'
                + (f'{H(t, 46, "Votre regard,<br><i>tout en douceur</i>", "h1")}</div></div></div>' if t.get("heroSoft") else
                f'{lbl(t, "LASH ACADEMY & PRO · JARRY", "letter-spacing: 0.24em; color: #A77BE0")}'
                f'{H(t, 40, "L’art du regard,<br>depuis 10 ans.", "h1")}</div></div></div>') +
                section(f'<p style="margin: 0; font-size: 15px; line-height: 1.6; color: {t["muted"]}">' + ("Cils, sourcils et semi-permanent à Jarry, Guadeloupe." if t.get("heroSoft") else "Cils, sourcils et maquillage semi-permanent sur mesure. Formations en Guadeloupe et à l’international.") + '</p>' + ctas, "8px 18px 28px", 18, "", "wrap px"))
    if k == "arch":
        return section(f'<div style="display: flex; justify-content: center"><img src="{SRC["gen-portrait"]}" alt="Cliente souriante, cils naturels et sourcils structurés" style="width: calc(250px * var(--hs, 1)); height: calc(320px * var(--hs, 1)); object-fit: cover; object-position: center 30%; border-radius: 999px 999px 24px 24px; display: block"></div>' +
            H(t, 46, "Votre regard,<br><i>tout en douceur</i>", "h1", "text-align: center") +
            f'<p style="margin: 0; font-size: 15px; line-height: 1.55; text-align: center; color: {t["muted"]}">Cils, sourcils et semi-permanent à Jarry, Guadeloupe.</p>' + f'<div style="display: flex; justify-content: center">{ctas}</div>', "20px 18px 28px", 18, "align-items: stretch", "px narrow")
    # poster
    return section(f'<div style="position: relative">{H(t, 74, "Cils.<br>Brows.<br>Regard.", "h1")}'
        f'<span style="position: absolute; right: 0; top: 8px; transform: rotate(8deg); background: #D8FF5C; border: 2px solid #0A0A0A; padding: 8px 10px; font-weight: 700; font-size: 13px; border-radius: 999px">10 ans d’expertise</span></div>'
        + ph(t, "pose volume russe", 260, 0) +
        f'<p style="margin: 0; font-size: 16px; line-height: 1.5; font-weight: 500">Le studio du regard à Jarry. Prestations, formations et produits pro.</p>' + ctas, "22px 18px 28px", 16)

def s_accueil(t):
    k = S(t)
    stats = [("10 ans", "d’expertise"), ("5/5", "note clientes"), ("5 pays", "académie 2027")]
    st = "".join(f'<div style="flex: 1; padding: 12px 10px; {("border-left: 1px solid " + t["soft"] + ";") if i else ""}"><div style="{t["head"]} font-size: 22px">{a.upper() if t["upper"] else a}</div><div style="font-size: 12px; color: {t["muted"]}; margin-top: 2px">{b}</div></div>' for i, (a, b) in enumerate(stats))
    stats_box = f'<div style="display: flex; margin: 0 18px; {("border-top: 1px solid #0E0E10; border-bottom: 1px solid #0E0E10;" if k=="m1" else t["card"] + " padding: 0;")}">{st}</div>'
    feat = ""
    for i, (cat, n, p, im) in enumerate([("Lashes", "Volume russe", "90 €", "gen-volume"), ("Brows", "Brow lift", "50 €", "gen-browlift"), ("Semi-permanent", "Microshading", "250 €", "gen-microshading")]):
        feat += f'<a href="{L(t,"prestations")}" style="flex: 0 0 230px; text-decoration: none; display: flex; flex-direction: column; gap: 8px">{ph(t, n, 240, i, img=im)}<span style="font-size: 12px; color: {t["muted"]}">{cat}</span><span style="display: flex; justify-content: space-between; font-weight: 600"><span style="{SOFT_NAME if t.get("softItalic") else ""}">{n}</span><span style="{SOFT_PRICE if t.get("softItalic") else ""}">{p}</span></span></a>'
    sess = ""
    for d, n, pl, s in [("[JJ] [mois]", "Extensions de cils", "Guadeloupe", "[N] places"), ("[JJ] [mois]", "Browlift & teinture", "Martinique", "Liste d’attente"), ("[JJ] [mois]", "Cils & browlift", "Guyane", "[N] places")]:
        sess += f'<a href="{L(t,"formations")}" style="display: flex; gap: 14px; align-items: center; padding: 14px 0; border-bottom: 1px solid {t["soft"]}; text-decoration: none"><span style="width: 62px; font-size: 13px; font-weight: 600">{d}</span><span style="flex: 1"><span style="display: block; font-weight: 600">{n}</span><span style="font-size: 13px; color: {t["muted"]}">{pl}</span></span>{badge(s, "amber" if "attente" in s else "violet")}</a>'
    gal = "".join(ph(t, x, 230, i, img=im, pos="center 30%") for i, (x, im) in enumerate([("Wispy + bottom lashes par Chadia", "ig-wispy-chadia"), ("Microshading cover, avant", "ig-cover"), ("Browlift et cils", "ig-browlift-cils"), ("Wispy, lumière studio", "gen-wispy")]))
    rev = ""
    for txt, n, d in REVIEWS:
        rev += card(t, f'<div aria-label="5 sur 5" style="color: {t["free"] if k!="m4" else "#5A1FD1"}; letter-spacing: 2px">★★★★★</div><p style="margin: 8px 0; font-size: 15px; line-height: 1.5">« {esc(txt)} »</p><div style="font-size: 12px; color: {t["muted"]}">{n} · {d} · avis vérifié</div>')
    infos = (f'<div style="display: flex; flex-direction: column; gap: 6px; font-size: 15px"><strong>Z.A Maya Hall, rue Henri Becquerel</strong><span>Jarry, 97122 Baie-Mahault</span></div>'
             + "".join(f'<div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid {t["soft"]}; font-size: 14px"><span>{a}</span><span>{b}</span></div>' for a, b in [("Lundi – vendredi", "9h – 18h"), ("Samedi", "9h – 17h"), ("Dimanche", "Fermé")])
             + btn(t, "Itinéraire", "#", "ghost", full=True))
    foot_bg = "#0E0E10" if k == "m1" else ("#151317" if k == "m2" else ("#EFE7F8" if k == "m3" else "#5A1FD1"))
    foot_ink = "#2B2233" if k == "m3" else "#FFFFFF"
    footer = (f'<footer style="background: {foot_bg}; color: {foot_ink}"><div class="wrap px" style="padding: 28px 18px; display: flex; flex-direction: column; gap: 14px; font-size: 14px">'
              f'<div style="display: flex; flex-wrap: wrap; gap: 10px 18px"><a href="#" style="color: {foot_ink}">FAQ</a><a href="#" style="color: {foot_ink}">Contact</a><a href="#" style="color: {foot_ink}">Instagram</a><a href="#" style="color: {foot_ink}">Mentions légales</a><a href="#" style="color: {foot_ink}">CGV</a><a href="#" style="color: {foot_ink}">Confidentialité &amp; cookies</a></div>'
              f'<form style="display: flex; flex-direction: column; gap: 6px; max-width: 440px"><label for="nl-{k}">Actualités et sessions (facultatif)</label><div style="display: flex; gap: 6px"><input id="nl-{k}" type="email" placeholder="votre@email.com" style="flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 1px solid {foot_ink}; background: transparent; color: {foot_ink}; border-radius: {t["br"] if t["br"]<50 else 22}px"><button type="button" style="min-height: 44px; padding: 0 16px; border: 0; background: {foot_ink}; color: {foot_bg}; font-weight: 600; border-radius: {t["br"] if t["br"]<50 else 22}px">OK</button></div></form></div></footer>')
    inner = (topbar(t) + hero(t) + '<div class="wrap">' + stats_box +
             section(row(H(t, 30, "Prestations phares"), f'<a href="{L(t,"prestations")}" style="font-size: 14px; font-weight: 600">Tarifs →</a>') + f'<div class="scr">{feat}</div>', "36px 18px 8px") +
             '<div class="g g2 px" style="padding: 0 18px; column-gap: 48px">' + section(H(t, 30, "Prochaines sessions") + f'<div>{sess}</div>', "28px 0 8px", 8, "", "") + section(H(t, 30, "Nous trouver") + infos, "28px 0 8px", 12, "", "") + '</div>' +
             section(H(t, 30, "Le studio") + f'<div class="g g2" style="gap: 12px">{ph(t, "Laurence, fondatrice de LH-PURPLE", 300, 0, img="ig-laurence", pos="center 25%")}{ph(t, "Le studio de Jarry et son néon LH Purple", 300, 1, img="ig-studio-neon", pos="center 40%")}</div>' + f'<p style="margin: 0; font-size: 15px; line-height: 1.6">Laurence, esthéticienne spécialisée dans la beauté du regard, a fondé LH-PURPLE il y a 10 ans. Chadia, formée par elle, applique les mêmes protocoles. Boissons offertes, fauteuil confortable, Z.A Maya Hall à Jarry.</p>', "28px 18px 8px", 14) +
             section(H(t, 30, "Réalisations") + chips(t, ["Tout", "Cils", "Sourcils", "Semi-permanent", "Formations"]) + f'<div class="gal">{gal}</div>', "28px 18px 8px", 12) +
             section(row(H(t, 30, "Sur Instagram"), '<a href="https://www.instagram.com/lhpurple.lashesandbrows/" style="font-size: 14px; font-weight: 600">@lhpurple.lashesandbrows ↗</a>') + f'<div class="g g3" style="gap: 12px">{ph(t, "Publication : Formations 2027", 300, 0, img="ig-formations")}{ph(t, "Publication : Volume russe, 5 idées reçues", 300, 1, img="ig-volume")}' + card(t, f'<div style="display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; padding: 12px 0">{ph(t, "Logo LH Purple", 110, 0, w="150px", img="lh-logo", extra="object-fit: contain; border-radius: 0") if t.get("logoImg") else ph(t, "Logo LH Purple", 110, 0, w="110px", img="ig-logo", extra="border-radius: 50%")}<strong>8 940 abonnées</strong><span style="font-size: 14px; color: {t["muted"]}">Avant / après, coulisses et dates de formation.</span>{btn(t, "Suivre ↗", "https://www.instagram.com/lhpurple.lashesandbrows/", "ghost")}</div>') + '</div>', "28px 18px 8px", 12) +
             section(H(t, 30, "Avis clientes") + f'<div class="g g2">{rev}</div>', "28px 18px 40px", 12) + '</div>' + footer)
    return page(t, "Accueil", 390, 4450, inner)

def s_prestations(t):
    k = S(t)
    fiche = card(t,
        ph(t, "Pose wispy, détail des cils", 190, 0, img="gen-wispy", extra="margin-bottom: 14px") + f'{lbl(t, "FICHE PRESTATION")}<div style="margin-top: 8px">{H(t, 26, "Remplissage cil à cil ou mixte")}</div>'
        f'<div style="display: flex; gap: 16px; margin: 12px 0; font-size: 14px"><span>1h – 1h30</span><span style="font-weight: 700">50 € TTC</span><span style="color: {t["muted"]}">acompte [ACOMPTE] €</span></div>'
        f'<div style="background: {t["surface2"]}; padding: 12px; border-radius: {min(t["r"],14)}px; font-size: 14px; line-height: 1.5; {"border: 2px solid #0A0A0A;" if k=="m4" else ""}"><strong>Réservable en ligne seulement si</strong> votre pose a été faite chez LH-PURPLE il y a moins de 3 semaines. Sinon, choisissez une pose complète.</div>'
        f'<ul style="margin: 12px 0 0; padding-left: 18px; font-size: 14px; line-height: 1.6; color: {t["muted"]}"><li>Venir sans maquillage sur les yeux</li><li>Au moins 40 à 50 % des extensions encore en place</li><li>Poses réalisées ailleurs : non remplies</li></ul>'
        f'<div style="margin-top: 14px">{btn(t, "Réserver ce soin →", L(t,"reserver"), full=True)}</div>')
    faq = ""
    for q, open_ in [("Pourquoi un acompte ?", True), ("Jusqu’à quand puis-je annuler ou déplacer ?", False), ("Remplissez-vous une pose faite ailleurs ?", False), ("Comment préparer mon rendez-vous ?", False), ("Formations : kits et financement", False), ("Retrait à Jarry ou livraison ?", False)]:
        body = f'<p style="margin: 8px 0 0; font-size: 14px; line-height: 1.55; color: {t["muted"]}">Il réserve votre créneau. Il est non remboursable en cas d’annulation ou de modification moins de 24 h avant le rendez-vous.</p>' if open_ else ""
        faq += f'<div style="padding: 14px 0; border-bottom: 1px solid {t["soft"]}"><button type="button" aria-expanded="{str(open_).lower()}" style="width: 100%; display: flex; justify-content: space-between; gap: 12px; border: 0; background: none; padding: 0; min-height: 28px; font: 600 15px {t["body"]}; color: {t["ink"]}; text-align: left; cursor: pointer"><span>{esc(q)}</span><span aria-hidden="true">{"−" if open_ else "+"}</span></button>{body}</div>'
    search = f'<label for="faq-{k}" style="font-size: 13px; color: {t["muted"]}">Rechercher dans la FAQ</label><input id="faq-{k}" type="search" placeholder="acompte, remplissage, livraison…" style="min-height: 46px; padding: 0 14px; border: {"2px solid #0A0A0A" if k=="m4" else "1px solid " + t["line"]}; border-radius: {t["br"] if t["br"]<50 else 23}px; background: {t["surface"]}; color: {t["ink"]}; font: 15px {t["body"]}">'
    inner = (topbar(t, L(t, "accueil"), "Prestations & tarifs") +
             '<div class="wrap">' + section(H(t, 40, "Prestations<br>&amp; tarifs", "h1") + f'<p style="margin: 0; font-size: 14px; line-height: 1.5; color: {t["muted"]}">Prix TTC. Acompte demandé à la réservation. Un doute ? Prenez un rendez-vous conseil (10 €, déduit de la prestation).</p>' + chips(t, ["Lashes", "Brows", "Semi-permanent", "Détatouage", "Conseil"]), "24px 18px 8px", 14) +
             '<div class="g split px" style="padding: 0 18px">' + '<div>' + section(f'<div>{price_rows(t, SERV["Lashes"])}</div>', "8px 0", 16, "", "") + section(H(t, 28, "Questions fréquentes") + search + f'<div>{faq}</div>', "24px 0 36px", 12, "", "") + '</div>' +
             section(fiche, "16px 0", 16, "", "") + '</div></div>')
    return page(t, "Prestations, tarifs et FAQ", 390, 1820, inner)

def s_reserver(t):
    k = S(t)
    def seg(labels, on):
        out = ""
        for i, l in enumerate(labels):
            o = i == on
            if k == "m1":
                st = f"border: 1px solid #0E0E10; {'background:#0E0E10;color:#fff;' if o else 'background:#fff;color:#0E0E10;'}"
            elif k == "m2":
                st = f"border: 1px solid {'#A77BE0' if o else '#3A3540'}; {'background:#A77BE0;color:#0B0A0C;' if o else 'background:transparent;color:#F2EEF4;'} border-radius: 2px;"
            elif k == "m3":
                st = f"border: 0; border-radius: 999px; {'background:#6E4BB5;color:#fff;' if o else 'background:#fff;color:#2B2233;box-shadow:0 0 0 1px #E4DAEC;'}"
            else:
                st = f"border: 2px solid #0A0A0A; border-radius: 12px; {'background:#0A0A0A;color:#D8FF5C;' if o else 'background:#fff;color:#0A0A0A;'}"
            out += f'<button type="button" aria-pressed="{str(o).lower()}" style="flex: 1; min-height: 44px; font: 600 14px {t["body"]}; cursor: pointer; {st}">{l}</button>'
        return f'<div style="display: flex; gap: 6px">{out}</div>'
    days = ""
    for i, (d, n) in enumerate(zip(["lun", "mar", "mer", "jeu", "ven", "sam", "dim"], range(14, 21))):
        o, off = i == 2, i == 6
        if o:
            st = f"background: {t['ink'] if k!='m4' else '#0A0A0A'}; color: {t['bg'] if k!='m4' else '#D8FF5C'}; border: 1px solid {t['ink']};"
        elif off:
            st = f"background: {t['surface2'] if k!='m2' else '#1D1A20'}; color: {t['muted']}; border: 1px solid transparent; text-decoration: line-through;"
        else:
            st = f"background: {t['surface']}; color: {t['ink']}; border: {'2px solid #0A0A0A' if k=='m4' else '1px solid ' + t['soft']};"
        days += f'<button type="button" aria-label="{d} {n}{", fermé" if off else ""}" aria-pressed="{str(o).lower()}" style="min-height: 58px; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: {min(t["r"],12)}px; font-family: {t["body"]}; cursor: pointer; {st}"><span style="font-size: 11px">{d}</span><span style="font-size: 18px; font-weight: 700">{n}</span></button>'
    slots = ""
    kinds = ["free", "full", "free", "wait", "free", "on", "full", "free", "wait"]
    for tm, kd in zip(["09:00", "09:30", "10:30", "11:00", "13:30", "14:00", "15:00", "15:30", "16:30"], kinds):
        base = f"min-height: 52px; border-radius: {min(t['r'],12)}px; font: 600 15px {t['body']}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;"
        tag = ""
        if kd == "free":
            st = f"background: {t['surface']}; color: {t['free'] if k!='m2' else '#D9C6F5'}; border: {'2px' if k=='m4' else '1.5px'} solid {t['free']};"
        elif kd == "on":
            st = f"background: {t['free']}; color: {'#0B0A0C' if k=='m2' else '#FFFFFF'}; border: 2px solid {t['free']};"
            if k == "m4": st += " box-shadow: 3px 3px 0 #0A0A0A;"
        elif kd == "wait":
            st = "background: #FBEFD2; color: #6B4600; border: 1.5px solid #EBCB80;"; tag = "liste d’attente"
        else:
            st = f"background: {'#2A2630' if k=='m2' else '#ECEAEE'}; color: {'#8E8796' if k=='m2' else '#6E6875'}; border: 1.5px solid transparent; text-decoration: line-through;"; tag = "complet"
        dis = ' disabled' if kd == "full" else ""
        slots += f'<button type="button"{dis} aria-pressed="{str(kd=="on").lower()}" aria-label="{tm}, {"sélectionné" if kd=="on" else tag or "disponible"}" style="{base} {st}">{tm}<span style="font-size: 10px; font-weight: 500">{tag}</span></button>'
    legend = "".join(f'<span style="display: flex; align-items: center; gap: 6px"><span style="width: 10px; height: 10px; border-radius: 3px; {c}"></span>{n}</span>' for n, c in [("Disponible", f"border: 2px solid {t['free']}"), ("Complet", "background: #CFC8D3"), ("Liste d’attente", "background: #EBCB80")])
    wait = card(t, f'<div style="font-weight: 600; font-size: 15px">Aucun créneau qui vous convient ?</div><p style="margin: 6px 0 12px; font-size: 14px; line-height: 1.5; color: {t["muted"]}">Inscrivez-vous sur la liste d’attente : si une place se libère, vous recevez un lien valable [durée] pour la réserver.</p>{btn(t, "Rejoindre la liste d’attente", "#", "ghost", full=True)}')
    bar_bg = "#0E0E10" if k == "m1" else ("#151317" if k == "m2" else ("#FFFFFF" if k == "m3" else "#5A1FD1"))
    bar_ink = "#2B2233" if k == "m3" else "#FFFFFF"
    bar = (f'<div style="margin-top: auto; background: {bar_bg}; color: {bar_ink};  {"border-top: 2px solid #0A0A0A;" if k=="m4" else ""} {"box-shadow: 0 -8px 24px rgba(43,34,51,0.08); border-radius: 22px 22px 0 0;" if k=="m3" else ""} {"border-top: 1px solid #3A3540;" if k=="m2" else ""}"><div class="narrow" style="padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 6px">'
           f'<div style="display: flex; justify-content: space-between; font-size: 13px; opacity: 0.85"><span>Mer 16 · 14:00 · Laurence</span><span>90 € TTC</span></div>'
           f'<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 14px">Acompte aujourd’hui</span><span style="{t["head"]} font-size: 24px">[ACOMPTE] €</span></div>'
           f'<div style="font-size: 12px; opacity: 0.85">Solde [SOLDE] € à l’institut</div>'
           f'<div style="margin-top: 6px">{btn(t, "Continuer →", L(t,"paiement"), "accent" if k in ("m1","m2") else "primary", full=True)}</div></div></div>')
    inner = (topbar(t, L(t, "prestations"), "Étape 3 sur 5", None) + '<div class="wrap g split px" style="padding: 0 18px; column-gap: 48px">' +
             section(H(t, 34, "Choisir un créneau", "h1") +
                     card(t, row(f'<span style="display: flex; gap: 12px; align-items: center"><img src="{SRC["gen-volume"]}" alt="" style="width: 52px; height: 52px; object-fit: cover; border-radius: {min(t["r"],12)}px"><span><strong>Volume russe</strong><br><span style="font-size: 13px; color: {t["muted"]}">1h30 · 90 € TTC</span></span></span>', f'<a href="{L(t,"prestations")}" style="font-size: 14px; font-weight: 600">Modifier</a>', "align-items: center")) +
                     lbl(t, "AVEC") + seg(["1re dispo", "Laurence", "Chadia"], 1) +
                     row(lbl(t, "[MOIS ANNÉE]"), f'<span style="font-size: 12px; color: {t["muted"]}">heure de Guadeloupe</span>') +
                     f'<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px">{days}</div>' +
                     lbl(t, "HORAIRES") + f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">{slots}</div>' +
                     f'<div style="display: flex; flex-wrap: wrap; gap: 14px; font-size: 12px; color: {t["muted"]}">{legend}</div>',
                     "18px 0 24px", 14, "", "") + section(wait, "18px 0 24px", 14, "", "") + '</div>' + bar)
    return page(t, "Réservation — créneau", 390, 1120, inner, "display: flex; flex-direction: column;")

def s_paiement(t):
    k = S(t)
    rec = card(t, "".join(f'<div style="display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; font-size: 14px; {"border-top: 1px solid " + t["soft"] + ";" if i else ""}"><span style="color: {t["muted"]}">{a}</span><span style="text-align: right; font-weight: 600">{b}</span></div>' for i, (a, b) in enumerate([("Prestation", "Volume russe"), ("Date", "Mercredi 16 · 14:00"), ("Avec", "Laurence"), ("Lieu", "Jarry, Baie-Mahault"), ("Total TTC", "90,00 €")])))
    opts = ""
    for i, (title, sub, right) in enumerate([("Acompte", "Solde [SOLDE] € à l’institut", "[ACOMPTE] €"), ("Payer la totalité", "Rien à régler sur place", "90,00 €"), ("Alma · en plusieurs fois", "Sous réserve d’acceptation · lien individuel", "dès [X] €")]):
        on = i == 0
        bd = f"2px solid {t['free']}" if on else (f"2px solid #0A0A0A" if k == "m4" else f"1px solid {t['soft']}")
        opts += f'<label style="display: flex; gap: 12px; align-items: center; padding: 14px; border: {bd}; border-radius: {min(t["r"],16)}px; background: {t["surface"]}; cursor: pointer"><input type="radio" name="pay-{k}" {"checked" if on else ""} style="width: 20px; height: 20px; accent-color: {t["free"]}"><span style="flex: 1"><span style="display: block; font-weight: 600; font-size: 15px">{title}</span><span style="font-size: 12px; color: {t["muted"]}">{sub}</span></span><span style="font-weight: 700">{right}</span></label>'
    login = f'<div style="display: flex; align-items: center; gap: 10px; font-size: 14px"><span style="width: 32px; height: 32px; border-radius: 50%; background: {t["surface2"] if k!="m4" else "#D8FF5C"}; display: flex; align-items: center; justify-content: center; font-weight: 700; color: {t["ink"] if k!="m4" else "#0A0A0A"}">[I]</span><span>Connectée avec Google · <a href="#">changer</a></span></div>'
    cgv = f'<label style="display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.5"><input type="checkbox" style="width: 20px; height: 20px; margin: 0; flex-shrink: 0; accent-color: {t["free"]}"><span>J’accepte les <a href="#">CGV</a> et les conditions : acompte non remboursable en cas d’annulation ou de modification moins de 24 h avant. <a href="#">Confidentialité</a></span></label>'
    timer = f'<div style="display: flex; gap: 8px; align-items: center; font-size: 13px; color: {t["muted"]}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>Créneau retenu pour vous pendant [10] min</div>'
    after = card(t, f'<div style="font-weight: 600; margin-bottom: 8px">Après le paiement</div>' + "".join(f'<div style="display: flex; gap: 10px; padding: 6px 0; font-size: 14px"><span style="width: 52px; color: {t["muted"]}">{a}</span><span>{b}</span></div>' for a, b in [("Tout de suite", "E-mail de confirmation et lien de gestion"), ("J−1", "Rappel avec accès au rendez-vous"), ("Jour J", "Rappel avec heure et itinéraire")]))
    inner = (topbar(t, L(t, "reserver"), "Étape 5 sur 5", None) + '<div class="wrap g split px" style="padding: 0 18px; column-gap: 48px">' +
             section(H(t, 34, "Récapitulatif<br>&amp; paiement", "h1") + login + rec + lbl(t, "COMMENT RÉGLER ?") + opts + timer, "18px 0 8px", 14, "", "") + section(cgv +
                     btn(t, "Payer [ACOMPTE] € →", L(t, "espace"), full=True) +
                     f'<p style="margin: 0; font-size: 12px; text-align: center; color: {t["muted"]}">Paiement sécurisé · aucune donnée de carte conservée par LH-PURPLE</p>' + after,
                     "18px 0 32px", 14, "", "") + '</div>')
    return page(t, "Paiement", 390, 1220, inner)

def s_espace(t):
    k = S(t)
    nxt = card(t, f'{lbl(t, "PROCHAIN RENDEZ-VOUS")}<div style="margin: 8px 0 4px">{H(t, 26, "Mer 16 déc. · 14:00")}</div><div style="font-size: 14px">Volume russe · avec Laurence</div>'
               f'<div style="display: flex; gap: 8px; margin: 12px 0">{badge("Acompte payé", "orange")}{badge("Solde [SOLDE] € sur place", "grey")}</div>'
               f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">{btn(t, "Déplacer", "#", "ghost", True, "padding: 0 8px; font-size: 14px")}{btn(t, "Annuler", "#", "ghost", True, "padding: 0 8px; font-size: 14px")}{btn(t, "Itinéraire", "#", "ghost", True, "padding: 0 8px; font-size: 14px")}</div>'
               f'<p style="margin: 10px 0 0; font-size: 12px; color: {t["muted"]}">Modifiable jusqu’au mar 15 à 14:00 (24 h avant).</p>')
    todo = card(t, f'<div style="display: flex; gap: 12px; align-items: center"><span aria-hidden="true" style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: #FBEFD2; color: #6B4600; display: flex; align-items: center; justify-content: center; font-weight: 700">!</span><span style="flex: 1"><span style="display: block; font-weight: 600; font-size: 15px">Formulaire à signer</span><span style="font-size: 13px; color: {t["muted"]}">Consentement microshading · avant le 4 janv.</span></span></div><div style="margin-top: 12px">{btn(t, "Lire et signer →", L(t,"consentement"), full=True)}</div>')
    def lst(title, rows):
        r = "".join(f'<a href="#" style="display: flex; justify-content: space-between; gap: 10px; padding: 13px 0; border-bottom: 1px solid {t["soft"]}; font-size: 14px; text-decoration: none"><span>{a}</span><span style="color: {t["muted"]}">{b}</span></a>' for a, b in rows)
        return section(H(t, 24, title) + f'<div>{r}</div>', "20px 0 4px", 4, "", "")
    prefs = section(H(t, 24, "Préférences") + "".join(f'<label style="display: flex; justify-content: space-between; align-items: center; min-height: 48px; font-size: 14px; border-bottom: 1px solid {t["soft"]}"><span>{a}</span><input type="checkbox" {"checked" if c else ""} style="width: 22px; height: 22px; accent-color: {t["free"]}"></label>' for a, c in [("Rappels par e-mail (J−1 et jour J)", True), ("Actualités et sessions de formation", False), ("Offres promotionnelles", False)]), "20px 0 32px", 4, "", "")
    inner = (topbar(t, L(t, "accueil"), "Mon espace", None) + '<div class="wrap g split px" style="padding: 0 18px; column-gap: 48px">' +
             section(H(t, 34, "Bonjour [Prénom]", "h1") + chips(t, ["Rendez-vous", "Documents", "Commandes", "Formations"]) + nxt + todo, "18px 0 8px", 14, "", "") + '<div>' +
             lst("Historique", [("Volume russe · 18 nov.", "Réalisé"), ("Remplissage · 9 déc. 2025", "Réalisé"), ("Brow lift · 2 oct. 2025", "Annulé")]) +
             lst("Documents signés", [("Consentement · v1.2 · PDF", "12 nov."), ("Facture n° [000123]", "18 nov.")]) +
             lst("Commandes", [("Commande n° [4471] · retrait Jarry", "Prête"), ("Commande n° [4398] · livrée", "Avis ?")]) + prefs + '</div></div>')
    return page(t, "Espace cliente", 390, 1440, inner)

def s_consent(t):
    k = S(t)
    steps = "".join(f'<span style="flex: 1; height: 4px; border-radius: 2px; background: {t["free"] if i < 3 else t["soft"]}"></span>' for i in range(4))
    info = card(t, f'<div style="font-weight: 600; margin-bottom: 6px">1 · Information préalable</div><ul style="margin: 0; padding-left: 18px; font-size: 14px; line-height: 1.6; color: {t["muted"]}"><li>Nature de l’acte, risques et précautions</li><li>Durée de tenue et retouches conseillées</li><li>Soins à suivre les jours suivants</li></ul><a href="#" style="display: inline-block; margin-top: 8px; font-size: 14px; font-weight: 600">Lire le document complet (PDF)</a>')
    qs = ""
    for q in ["Avez-vous une allergie connue aux pigments ou aux anesthésiants locaux ?", "Suivez-vous un traitement pouvant gêner la cicatrisation ?", "Avez-vous une question à poser à la praticienne avant la séance ?"]:
        qs += f'<fieldset style="border: 0; padding: 10px 0; margin: 0; border-bottom: 1px solid {t["soft"]}"><legend style="font-size: 14px; line-height: 1.45; padding: 0; margin-bottom: 8px">{q}</legend><div style="display: flex; gap: 8px">' + "".join(f'<label style="flex: 1; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: {"2px solid #0A0A0A" if k=="m4" else "1px solid " + t["soft"]}; border-radius: {min(t["r"],12)}px; font-size: 14px"><input type="radio" name="q{hash(q)%999}-{k}" style="accent-color: {t["free"]}">{a}</label>' for a in ["Oui", "Non"]) + '</div></fieldset>'
    q2 = card(t, f'<div style="font-weight: 600">2 · Questions utiles à la prestation</div><p style="margin: 4px 0 0; font-size: 12px; color: {t["muted"]}">Seulement ce qui est nécessaire. Visible uniquement par la praticienne, jamais envoyé par e-mail.</p>{qs}')
    photo = card(t, f'<div style="font-weight: 600; margin-bottom: 8px">3 · Photos (facultatif)</div><label style="display: flex; gap: 10px; font-size: 14px; line-height: 1.5"><input type="checkbox" style="width: 20px; height: 20px; margin: 0; flex-shrink: 0; accent-color: {t["free"]}">J’autorise LH-PURPLE à publier les photos de ma prestation sur le site et les réseaux.</label>')
    sig = card(t, f'<div style="font-weight: 600; margin-bottom: 8px">4 · Signature</div><div role="img" aria-label="Zone de signature" style="height: 140px; border: 1.5px dashed {t["muted"]}; border-radius: {min(t["r"],12)}px; display: flex; align-items: center; justify-content: center; color: {t["muted"]}; font-size: 13px">Signez ici avec le doigt</div><div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 12px; color: {t["muted"]}"><span>[Prénom Nom] · [date]</span><button type="button" style="border: 0; background: none; padding: 0; min-height: 32px; color: {t["ink"]}; font: 600 13px {t["body"]}; text-decoration: underline">Effacer</button></div>')
    inner = (topbar(t, L(t, "espace"), "Consentement", None) +
             section(f'<div style="display: flex; gap: 4px">{steps}</div>' + H(t, 30, "Maquillage semi-permanent · microshading", "h1") +
                     f'<p style="margin: 0; font-size: 13px; color: {t["muted"]}">Formulaire v1.2 · rendez-vous du [date] avec Laurence</p>' + info + q2 + photo + sig +
                     btn(t, "Signer le formulaire", L(t, "espace"), full=True) +
                     f'<p style="margin: 0; font-size: 12px; line-height: 1.5; text-align: center; color: {t["muted"]}">Le PDF signé reste consultable dans votre espace. La praticienne valide le dossier avant la séance.</p>',
                     "18px 18px 32px", 14, "", "px narrow"))
    return page(t, "Consentement", 390, 1460, inner)

def s_formations(t):
    k = S(t)
    hero_bg = {"m1": "#B79CF2", "m2": "#151317", "m3": "#EFE7F8", "m4": "#5A1FD1"}[k]
    hero_ink = {"m1": "#0E0E10", "m2": "#F2EEF4", "m3": "#2B2233", "m4": "#FFFFFF"}[k]
    hero = f'<div style="background: {hero_bg}; color: {hero_ink}; {"border-bottom: 2px solid #0A0A0A;" if k=="m4" else ""}"><div class="wrap px" style="padding: 28px 18px; display: flex; flex-direction: column; gap: 12px">{H(t, 46, "Académie<br>2027", "h1")}<p style="margin: 0; font-size: 15px; line-height: 1.5">Extensions de cils, browlift et teinture, transmis par Laurence. Guadeloupe, Martinique, Guyane, La Réunion, Sénégal.</p></div><div class="wrap px" style="padding: 0 18px 28px">{ph(t, "Session de formation, pratique sur têtes d’entraînement", 240, 0, img="gen-academie", extra="height: calc(240px * var(--hs, 1) * var(--hs, 1))")}</div></div>'
    sess = ""
    for pl, n, lv, s in [("Jarry, Guadeloupe", "Extensions de cils", "Débutante", "[N] places"), ("Martinique", "Browlift & teinture", "Tous niveaux", "Complet · liste d’attente"), ("Guyane", "Cils & browlift", "Débutante", "[N] places")]:
        w = "attente" in s
        sess += card(t, f'<div style="display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: {t["muted"]}"><span>[JJ mois 2027] · {pl}</span><span>{lv}</span></div><div style="margin: 8px 0">{H(t, 24, n, "h3")}</div><div style="font-size: 13px; color: {t["muted"]}">[Durée] · présentiel · kit en option [PRIX] €</div><div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px"><span style="font-weight: 700; font-size: 18px">[PRIX] €</span>{badge(s, "amber" if w else "green")}</div><div style="margin-top: 12px">{btn(t, "Rejoindre la liste" if w else "S’inscrire →", L(t, "stagiaire"), "ghost" if w else "primary", full=True)}</div>')
    fin = card(t, f'<div style="font-weight: 600; margin-bottom: 8px">Financement</div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-top: 1px solid {t["soft"]}"><span>{a}</span><span style="color: {t["muted"]}">{b}</span></div>' for a, b in [("Personnel", "échéancier possible"), ("Entreprise", "devis et convention"), ("CPF", "si session éligible ↗")]))
    quiz = card(t, f'<div style="font-weight: 600; margin-bottom: 10px">Questionnaire d’entrée</div>' + "".join(f'<label style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; font-size: 13px; color: {t["muted"]}">{a}<select style="min-height: 44px; padding: 0 10px; border: {"2px solid #0A0A0A" if k=="m4" else "1px solid " + t["soft"]}; border-radius: {min(t["r"],12)}px; background: {t["surface"]}; color: {t["ink"]}; font: 15px {t["body"]}"><option>{b}</option></select></label>' for a, b in [("Votre niveau", "Débutante"), ("Objectif", "Me lancer à mon compte"), ("Kit", "Avec kit")]))
    inner = (topbar(t, L(t, "accueil"), None, "Espace élève", "x-stagiaire") + hero +
             '<div class="wrap">' + section(chips(t, ["Toutes", "Antilles", "Guyane", "Réunion", "Sénégal"]) + f'<div class="g g3">{sess}</div>' + '<div class="g g3">' + fin + quiz +
                     card(t, f'{badge("Bientôt", "violet")}<div style="margin: 8px 0 4px; font-weight: 600; font-size: 16px">Parcours en ligne</div><p style="margin: 0 0 10px; font-size: 14px; color: {t["muted"]}">Vidéos, fiches, quiz et devoirs corrigés.</p>{btn(t, "Être prévenue", "#", "ghost", full=True)}') + '</div>',
                     "18px 18px 32px", 14) + '</div>')
    return page(t, "Académie", 390, 1860, inner)

def s_stagiaire(t):
    k = S(t)
    statuses = ["Demande", "Dossier", "Validé", "Inscrite", "Présente", "Terminé"]
    tl = "".join(f'<div style="flex: 1; display: flex; flex-direction: column; gap: 6px; align-items: center"><span style="width: 100%; height: 4px; border-radius: 2px; background: {t["free"] if i <= 1 else t["soft"]}"></span><span style="font-size: 10px; color: {t["ink"] if i==1 else t["muted"]}; font-weight: {700 if i==1 else 400}">{s}</span></div>' for i, s in enumerate(statuses))
    docs = ""
    for n, st, kd in [("Pièce d’identité", "Validé", "green"), ("Justificatif de financement", "À corriger", "red"), ("Attestation d’assurance", "Déposé", "violet"), ("Photo de vos réalisations", "À fournir", "grey")]:
        docs += f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid {t["soft"]}; font-size: 14px"><span>{n}</span>{badge(st, kd)}</div>'
    msgs = (f'<div style="align-self: flex-start; max-width: 80%; background: {t["surface2"]}; padding: 10px 12px; border-radius: {min(t["r"],14)}px; font-size: 14px; line-height: 1.45">Votre justificatif est illisible, pouvez-vous le redéposer ?<div style="font-size: 11px; color: {t["muted"]}; margin-top: 4px">Laurence · 10:12</div></div>'
            f'<div style="align-self: flex-end; max-width: 80%; background: {t["free"]}; color: {"#0B0A0C" if k=="m2" else "#FFFFFF"}; padding: 10px 12px; border-radius: {min(t["r"],14)}px; font-size: 14px; line-height: 1.45">C’est fait, merci !<div style="font-size: 11px; opacity: 0.85; margin-top: 4px">Vous · 10:40</div></div>')
    mods = ""
    for i, (n, p) in enumerate([("Hygiène et sécurité", 100), ("Le cil naturel", 100), ("Matériel et colles", 60), ("Pose cil à cil", 0)]):
        mods += f'<div style="padding: 10px 0; border-bottom: 1px solid {t["soft"]}"><div style="display: flex; justify-content: space-between; font-size: 14px"><span>Module {i+1} · {n}</span><span style="color: {t["muted"]}">{p} %</span></div><div style="height: 6px; border-radius: 3px; background: {t["soft"]}; margin-top: 6px"><div style="width: {p}%; height: 6px; border-radius: 3px; background: {t["free"]}"></div></div></div>'
    inner = (topbar(t, L(t, "formations"), "Espace élève", None) +
             '<div class="wrap">' + section(H(t, 30, "Extensions de cils · Guadeloupe", "h1") + f'<div style="font-size: 14px; color: {t["muted"]}">[JJ mois 2027] · Jarry · 9h – 17h (heure locale)</div>' + f'<div style="display: flex; gap: 4px">{tl}</div>', "18px 18px 8px", 12) +
             section('<div class="g g2">' + card(t, f'<div style="font-weight: 600; margin-bottom: 4px">Pièces du dossier</div><p style="margin: 0 0 4px; font-size: 12px; color: {t["muted"]}">PDF ou photo, 10 Mo max.</p>{docs}<div style="margin-top: 12px">{btn(t, "Déposer une pièce", "#", full=True)}</div>') +
                     card(t, f'<div style="font-weight: 600; margin-bottom: 8px">À signer</div><div style="display: flex; justify-content: space-between; align-items: center; font-size: 14px"><span>Contrat de formation (prérempli)</span><a href="#" style="font-weight: 600">Signer</a></div>') +
                     card(t, f'<div style="font-weight: 600; margin-bottom: 8px">Paiement</div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px"><span>{a}</span><span>{b}</span></div>' for a, b in [("Formation + kit", "[PRIX] €"), ("1er versement", "[MONTANT] € · payé"), ("2e versement", "[MONTANT] € · [date]")])) +
                     card(t, f'<div style="font-weight: 600; margin-bottom: 10px">Messages avec la formatrice</div><div style="display: flex; flex-direction: column; gap: 8px">{msgs}</div><div style="display: flex; gap: 6px; margin-top: 12px"><label for="msg-{k}" style="position: absolute; left: -9999px">Votre message</label><input id="msg-{k}" placeholder="Votre message…" style="flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: {"2px solid #0A0A0A" if k=="m4" else "1px solid " + t["soft"]}; border-radius: {min(t["br"],22)}px; background: {t["surface"]}; color: {t["ink"]}; font: 14px {t["body"]}"><button type="button" aria-label="Joindre un fichier" style="width: 44px; border: 0; background: none; color: {t["ink"]}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"></path></svg></button></div>') +
                     card(t, f'<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-weight: 600">Cours en ligne</span><span style="font-size: 12px; color: {t["muted"]}">accès jusqu’au [date]</span></div>{mods}<div style="margin-top: 12px">{btn(t, "Reprendre : Matériel et colles →", "#", full=True)}</div>') + '</div>',
                     "8px 18px 32px", 14) + '</div>')
    return page(t, "Portail stagiaire", 390, 1560, inner)

def s_boutique(t):
    k = S(t)
    prods = ""
    POS = ["70% 40%", "40% 45%", "55% 55%", "20% 60%", "25% 30%", "85% 80%"]
    for i, (n, p, s) in enumerate([("Colle pro [référence]", "[PRIX] €", "En stock"), ("Primer", "[PRIX] €", "Plus que [3]"), ("Bonder", "[PRIX] €", "En stock"), ("Remover crème", "[PRIX] €", "Épuisé"), ("Boîte de cils 0.07 mixte", "[PRIX] €", "En stock"), ("Mousse nettoyante", "[PRIX] €", "En stock")]):
        kd = "red" if s == "Épuisé" else ("amber" if "Plus" in s else "green")
        prods += f'<a href="#" style="display: flex; flex-direction: column; gap: 6px; text-decoration: none">{ph(t, n, 160, i, img="gen-produits", extra="object-fit: none; object-position: " + POS[i])}<span style="font-size: 14px; font-weight: 600; line-height: 1.3">{n}</span><span style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 14px">{p}</span>{badge(s, kd)}</span></a>'
    cart_items = "".join(f'<div style="display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px"><span>{a}</span><span>{b}</span></div>' for a, b in [("Colle pro × 1", "[PRIX] €"), ("Boîte de cils × 2", "[PRIX] €")])
    ship = "".join(f'<label style="display: flex; gap: 10px; align-items: center; min-height: 44px; font-size: 14px"><input type="radio" name="ship-{k}" {"checked" if i==0 else ""} style="width: 20px; height: 20px; accent-color: {t["free"]}"><span style="flex: 1">{a}</span><span style="color: {t["muted"]}">{b}</span></label>' for i, (a, b) in enumerate([("Retrait à Jarry", "gratuit"), ("Livraison Guadeloupe", "[tarif] €"), ("Autres zones desservies", "[tarif] €")]))
    cart = card(t, f'<div style="display: flex; justify-content: space-between"><span style="font-weight: 600">Panier</span><span style="font-size: 13px; color: {t["muted"]}">3 articles</span></div>{cart_items}<div style="height: 1px; background: {t["soft"]}; margin: 6px 0"></div>{ship}<div style="display: flex; gap: 6px; margin: 8px 0"><label for="promo-{k}" style="position: absolute; left: -9999px">Code promo</label><input id="promo-{k}" placeholder="Code promo" style="flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: {"2px solid #0A0A0A" if k=="m4" else "1px solid " + t["soft"]}; border-radius: {min(t["br"],22)}px; background: {t["surface"]}; color: {t["ink"]}; font: 14px {t["body"]}">{btn(t, "Appliquer", "#", "ghost")}</div><div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 17px; margin: 6px 0 12px"><span>Total TTC</span><span>[TOTAL] €</span></div>{btn(t, "Commander →", "#", full=True)}<p style="margin: 8px 0 0; font-size: 12px; color: {t["muted"]}">Retours et remboursements : voir CGV. Certains produits voyagent selon leur fiche de sécurité.</p>', "margin-top: 6px")
    inner = (topbar(t, L(t, "accueil"), None, "Panier (3)", "x-boutique") + '<div class="wrap g split px" style="padding: 0 18px; column-gap: 40px">' +
             section(H(t, 40, "Boutique pro", "h1") + f'<p style="margin: 0; font-size: 14px; color: {t["muted"]}">Les produits utilisés à l’institut et en formation.</p>' + chips(t, ["Tout", "Colles", "Primers & bonders", "Removers", "Cils", "Accessoires"]) +
                     f'<div class="pg">{prods}</div>', "18px 0 16px", 14, "", "") + section(cart, "18px 0 32px", 14, "", "") + '</div>')
    return page(t, "Boutique et panier", 390, 1580, inner)
