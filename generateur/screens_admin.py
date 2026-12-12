from kit import *
from imgs import SRC

MENU = ["Agenda", "Clientes", "Formations", "Boutique & stock", "Caisse", "Rapports", "Campagnes & promos", "Accès & réglages"]

def shell(t, active, title, toolbar, body, h):
    k = S(t)
    items = ""
    for i, m in enumerate(MENU):
        on = m == active
        st = f"background: {t['sideOn']}; color: {t['sideOnInk']}; font-weight: 600;" if on else f"color: {t['sideInk']}; opacity: 0.85;"
        if k == "m4" and on: st += " border: 2px solid #0A0A0A;"
        cur = 'aria-current="page"' if on else ""
        items += f'<a href="#" {cur} style="display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: {min(t["r"],12)}px; font-size: 14px; text-decoration: none; white-space: nowrap; flex-shrink: 0; {st}">{m}</a>'
    side_border = f"border-right: 1px solid {t['line']};" if k == "m3" else ("border-right: 2px solid #0A0A0A;" if k == "m4" else "")
    side = (f'<nav class="side" aria-label="Administration" style="flex-shrink: 0; background: {t["sideBg"]}; color: {t["sideInk"]}; padding: 20px 12px; box-sizing: border-box; display: flex; gap: 4px; {side_border}">'
            f'<div style="padding: 0 12px 20px; color: {t["sideInk"]}; white-space: nowrap; flex-shrink: 0; display: flex; align-items: center; gap: 10px">{"" if t.get("logoImg") else f'<img src="{SRC["ig-logo"]}" alt="" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover">'}{t["logo"]}</div>{items}'
            f'<div class="sfoot" style="margin-top: auto; padding: 12px; font-size: 13px; border-top: 1px solid {t["soft"] if k!="m1" else "#3A3640"}"><div style="font-weight: 600">Laurence · Gérante</div><div style="opacity: 0.75; margin-top: 2px">Double authentification active</div></div></nav>')
    main = (f'<main style="flex: 1 1 320px; min-width: 0; padding: 20px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px">'
            f'<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px">{H(t, 30, title, "h1", "margin-right: auto")}{toolbar}</div>{body}</main>')
    return page(t, title.replace('&amp;', '&'), 1180, h, f'<div class="shell" style="min-height: 100vh">{side}{main}</div>')

def tbtn(t, label, kind="ghost", aria=None):
    a = f' aria-label="{aria}"' if aria else ""
    if kind == "primary":
        st = f"background: {t['primary']}; color: {t['primaryInk']}; border: {'2px solid #0A0A0A' if t['key']=='m4' else '0'};"
    else:
        st = f"background: {t['surface']}; color: {t['ink']}; border: {'2px solid #0A0A0A' if t['key']=='m4' else '1px solid ' + t['soft']};"
    return f'<button type="button"{a} style="min-height: 40px; padding: 0 14px; border-radius: {min(t["br"],20)}px; font: 600 14px {t["body"]}; cursor: pointer; {st}">{label}</button>'

def panel(t, inner, extra=""):
    k = S(t)
    if k == "m1":
        st = "border: 1px solid #0E0E10; padding: 16px;"
    else:
        st = t["card"]
    return f'<div style="{st} box-sizing: border-box; {extra}">{inner}</div>'

def a_agenda(t):
    k = S(t)
    tb = tbtn(t, "‹", aria="Jour précédent") + tbtn(t, "›", aria="Jour suivant") + tbtn(t, "Aujourd’hui") + f'<span style="font-weight: 600; font-size: 15px; padding: 0 6px">Mer 16 décembre</span>' + tbtn(t, "Jour · Semaine · Mois") + tbtn(t, "Bloquer un créneau") + tbtn(t, "+ Rendez-vous", "primary")
    legend = "".join(f'<span style="display: flex; align-items: center; gap: 6px"><span style="width: 10px; height: 10px; border-radius: 50%; background: {c}"></span>{n}</span>' for n, c in [("Rouge · aucun paiement", "#B42318"), ("Orange · acompte reçu, solde dû", "#E07B12"), ("Vert · payé en totalité", "#1F7A3D")])
    hours = "".join(f'<div style="height: 56px; font-size: 11px; color: {t["muted"]}; text-align: right; padding-right: 8px; box-sizing: border-box; transform: translateY(-7px)">{h}:00</div>' for h in range(9, 18))
    acc = {"red": "#B42318", "orange": "#E07B12", "green": "#1F7A3D"}
    lab = {"red": "Aucun paiement", "orange": "Acompte reçu", "green": "Payé"}
    def appt(s, d, tm, cl, sv, pay, new=False, sel=False):
        top = (s - 9) * 56 + 2; hh = d * 56 - 4
        bg = t["surface2"] if sel else t["surface"]
        bd = f"2px solid {t['free']}" if sel else (f"2px solid #0A0A0A" if k == "m4" else f"1px solid {t['soft']}")
        nw = badge("Nouvelle cliente", "violet") if new else ""
        return (f'<button type="button" aria-pressed="{str(sel).lower()}" style="position: absolute; left: 6px; right: 6px; top: {top}px; height: {hh}px; box-sizing: border-box; overflow: hidden; text-align: left; padding: 6px 8px; display: flex; flex-direction: column; gap: 3px; align-items: flex-start; background: {bg}; color: {t["ink"]}; border: {bd}; border-left: 5px solid {acc[pay]}; border-radius: {min(t["r"],8)}px; font: 12px {t["body"]}; cursor: pointer">'
                f'<span style="display: flex; justify-content: space-between; width: 100%; gap: 6px"><strong>{tm}</strong>{badge(lab[pay], pay)}</span><span style="font-weight: 600; font-size: 13px">{cl}</span><span style="color: {t["muted"]}">{sv}</span>{nw}</button>')
    def block(s, d, ttl, sub):
        top = (s - 9) * 56 + 2; hh = d * 56 - 4
        return f'<div style="position: absolute; left: 6px; right: 6px; top: {top}px; height: {hh}px; box-sizing: border-box; padding: 6px 8px; border: 1px dashed {t["muted"]}; border-radius: {min(t["r"],8)}px; background: repeating-linear-gradient(45deg, transparent 0 7px, {t["soft"]} 7px 9px); font-size: 12px; color: {t["muted"]}"><strong>{ttl}</strong><br>{sub}</div>'
    cols = [("Laurence", [appt(9, 2, "09:00", "[Cliente A]", "Mega volume russe", "green"), block(11, 2.5, "Indisponible", "Motif privé"), appt(13.5, 2.5, "13:30", "[Cliente C]", "Cover semi-permanent", "orange", True, True), appt(16, 1.5, "16:00", "[Cliente G]", "Retouche sourcils", "red")]),
            ("Chadia", [appt(9, 1.5, "09:00", "[Cliente B]", "Remplissage cil à cil", "orange"), appt(10.5, 2, "10:30", "[Cliente F]", "Wispy / Kim K", "green"), block(12.5, 1, "Pause", "Récurrente lun–sam"), appt(14, 1.5, "14:00", "[Cliente D]", "Pose mixte", "red", True)])]
    grid = f'<div style="width: 50px; flex-shrink: 0; padding-top: 44px">{hours}</div>'
    for n, items in cols:
        grid += f'<div style="flex: 1; min-width: 0; border-left: 1px solid {t["soft"]}"><div style="height: 44px; display: flex; align-items: center; padding: 0 12px; font-weight: 600; border-bottom: 1px solid {t["soft"]}">{n}</div><div style="position: relative; height: 504px; background: repeating-linear-gradient({t["surface"]} 0 55px, {t["soft"]} 55px 56px)">{"".join(items)}</div></div>'
    cal = panel(t, f'<div style="display: flex; min-width: 520px">{grid}</div>', "flex: 1 1 520px; min-width: 0; padding: 0; overflow-x: auto")
    fiche = panel(t,
        f'{lbl(t, "FICHE CLIENTE")}<div style="margin: 6px 0">{H(t, 24, "[Cliente C]")}</div><div style="display: flex; flex-wrap: wrap; gap: 6px">{badge("Nouvelle cliente", "violet")}{badge("Acompte reçu", "orange")}{badge("Confirmé", "grey")}</div>'
        f'<div style="font-size: 13px; color: {t["muted"]}; margin-top: 8px">[06 90 00 00 00] · [email]</div>'
        + "".join(f'<div style="display: flex; justify-content: space-between; padding: 7px 0; font-size: 13px; border-bottom: 1px solid {t["soft"]}"><span style="color: {t["muted"]}">{a}</span><span style="font-weight: 600">{b}</span></div>' for a, b in [("Prestation", "Cover · 13:30–16:00"), ("Total", "300,00 €"), ("Reste à payer", "[SOLDE] €"), ("Consentement", "signé · v1.2 · PDF")]) +
        f'<div style="margin-top: 10px; font-weight: 600; font-size: 13px">Notes privées</div><div style="font-size: 13px; line-height: 1.45; margin-top: 4px; padding: 8px; background: {t["surface2"]}; border-radius: {min(t["r"],8)}px">Ancien tracé estompé, diagnostic OK.<div style="font-size: 11px; color: {t["muted"]}; margin-top: 2px">Laurence · 2 déc.</div></div>'
        f'<div style="margin-top: 8px; display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 8px; border: 1px dashed {t["muted"]}; border-radius: {min(t["r"],8)}px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>Allergies et infos santé · accès habilité</div>'
        f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 12px">{tbtn(t, "Encaisser", "primary")}{tbtn(t, "Réalisé")}{tbtn(t, "Déplacer")}{tbtn(t, "Historique")}</div>',
        "flex: 0 1 290px")
    body = f'<div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: {t["muted"]}">{legend}<span style="margin-left: auto">Filtres : Laurence, Chadia · Jarry · toutes cabines</span></div><div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">{cal}{fiche}</div>'
    return shell(t, "Agenda", "Agenda", tb, body, 820)

def a_caisse(t):
    k = S(t)
    tb = tbtn(t, "Jour") + tbtn(t, "Semaine") + tbtn(t, "Mois", "primary") + tbtn(t, "Année") + tbtn(t, "Dates…") + tbtn(t, "Exporter CSV · XLSX · PDF")
    kpis = ""
    for n, v, d in [("Chiffre d’affaires", "[CA] €", "vs N−1 : [+x] %"), ("Encaissements", "[ENC] €", "vs N−1 : [x] %"), ("Panier moyen", "[PM] €", "[n] ventes distinctes"), ("Clientes uniques", "[n]", "dont [n] nouvelles"), ("Remplissage", "[x] %", "[n] absences · [n] annul.")]:
        kpis += panel(t, f'<div style="font-size: 12px; color: {t["muted"]}">{n}</div><div style="{t["head"]} font-size: 26px; margin: 6px 0">{v}</div><div style="font-size: 12px; color: {t["muted"]}">{d}</div>', "flex: 1 1 150px")
    bars = ""
    for i in range(12):
        a, b = [52, 61, 58, 70, 66, 74, 69, 80, 72, 85, 90, 64][i], [45, 55, 60, 58, 62, 66, 60, 71, 70, 76, 82, 0][i]
        bars += f'<div style="flex: 1; display: flex; align-items: flex-end; gap: 2px; height: 140px"><span style="flex: 1; height: {a}%; background: {t["free"]}; border-radius: {min(t["r"],3)}px {min(t["r"],3)}px 0 0"></span><span style="flex: 1; height: {b}%; background: {t["soft"]}; border-radius: {min(t["r"],3)}px {min(t["r"],3)}px 0 0"></span></div>'
    chart = panel(t, f'<div style="display: flex; justify-content: space-between; margin-bottom: 12px"><span style="font-weight: 600">CA par mois · année en cours vs N−1</span><span style="font-size: 12px; color: {t["muted"]}">Forme indicative · N−1 incomplet avant migration</span></div><div role="img" aria-label="Histogramme du chiffre d’affaires mensuel comparé à l’année précédente" style="display: flex; gap: 10px">{bars}</div><div style="display: flex; gap: 10px; margin-top: 6px; font-size: 11px; color: {t["muted"]}">' + "".join(f'<span style="flex: 1; text-align: center">{m}</span>' for m in "J F M A M J J A S O N D".split()) + '</div>', "flex: 2 1 520px")
    modes = panel(t, f'<div style="font-weight: 600; margin-bottom: 8px">Encaissements par mode</div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid {t["soft"]}"><span>{m}</span><span>[montant] €</span></div>' for m in ["Espèces", "Carte en ligne", "Carte sur place", "Alma", "Virement"]) + f'<div style="font-size: 12px; color: {t["muted"]}; margin-top: 8px">Frais prestataires et virements nets suivis à part.</div>', "flex: 1 1 260px")
    ex = panel(t, f'<div style="font-weight: 600; margin-bottom: 8px">Exemple de vente · rapprochement</div><div style="font-size: 14px; line-height: 1.6">Volume russe <strong>· vente 80,00 €</strong></div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-top: 1px solid {t["soft"]}"><span>{a}</span><span>{b}</span></div>' for a, b in [("[date] · acompte carte en ligne", "25,00 €"), ("[date] · solde espèces", "55,00 €"), ("Ventes comptées", "1 seule")]), "flex: 1 1 280px")
    cl = panel(t, f'<div style="font-weight: 600; margin-bottom: 8px">Caisse du jour</div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-top: 1px solid {t["soft"]}"><span>{a}</span><span>{b}</span></div>' for a, b in [("Fond de caisse", "[montant] €"), ("Espèces attendues", "[montant] €"), ("Espèces comptées", "[montant] €"), ("Écart", "[0,00] €")]) + f'<div style="margin-top: 10px">{tbtn(t, "Clôturer la caisse", "primary")}</div>', "flex: 1 1 280px")
    body = (f'<div style="display: flex; flex-wrap: wrap; gap: 12px">{kpis}</div>'
            f'<div style="display: flex; flex-wrap: wrap; gap: 12px">{chart}{modes}</div>'
            f'<div style="display: flex; flex-wrap: wrap; gap: 12px">{ex}{cl}' + panel(t, f'<div style="font-weight: 600; margin-bottom: 8px">Dossier expert-comptable</div><p style="margin: 0 0 10px; font-size: 13px; line-height: 1.5; color: {t["muted"]}">Ventes et encaissements datés, HT / TVA / TTC selon le paramétrage validé, avoirs, frais, clôtures et écarts.</p>{tbtn(t, "Générer la synthèse de décembre")}', "flex: 1 1 280px") + '</div>')
    return shell(t, "Caisse", "Caisse & rapports", tb, body, 780)

def a_gestion(t):
    k = S(t)
    tb = tbtn(t, "Journal des actions") + tbtn(t, "+ Nouveau", "primary")
    def th(cols):
        return "<tr>" + "".join(f'<th scope="col" style="text-align: {"left" if i==0 else "right"}; font-size: 12px; font-weight: 600; color: {t["muted"]}; padding: 6px 4px; border-bottom: 1px solid {t["line"] if k!="m2" else t["soft"]}">{c}</th>' for i, c in enumerate(cols)) + "</tr>"
    def tr(cells):
        return "<tr>" + "".join(f'<td style="text-align: {"left" if i==0 else "right"}; font-size: 13px; padding: 8px 4px; border-bottom: 1px solid {t["soft"]}">{c}</td>' for i, c in enumerate(cells)) + "</tr>"
    stock = panel(t, row(f'<span style="font-weight: 600">Stock</span>', tbtn(t, "Lancer un inventaire")) + f'<div style="display: flex; gap: 6px; margin: 10px 0">{badge("Boutique", "violet")}{badge("Kits formation", "grey")}{badge("Cabine", "grey")}</div><div style="overflow-x: auto"><table style="width: 100%; min-width: 400px; border-collapse: collapse">' + th(["Article", "Physique", "Réservé", "Dispo", ""]) +
                  "".join(tr([a, b, c, d, e]) for a, b, c, d, e in [("Colle pro [réf.]", "[n]", "[n]", "[n]", badge("OK", "green")), ("Primer", "[n]", "[n]", "[n]", badge("Stock bas", "amber")), ("Bonder", "[n]", "[n]", "[n]", badge("OK", "green")), ("Remover crème", "0", "0", "0", badge("Épuisé", "red")), ("Boîtes de cils 0.07", "[n]", "[n]", "[n]", badge("OK", "green")), ("Mousse nettoyante", "[n]", "[n]", "[n]", badge("Lot · péremption [date]", "amber"))]) + "</table></div>", "flex: 1 1 480px")
    promo = panel(t, row(f'<span style="font-weight: 600">Promotions</span>', tbtn(t, "Créer")) + '<div style="overflow-x: auto"><table style="width: 100%; min-width: 400px; border-collapse: collapse; margin-top: 8px">' + th(["Offre", "Période", "Utilisations"]) +
                  "".join(tr([a, b, c]) for a, b, c in [("NOEL · −10 % lashes (hors remplissages)", "1–24 déc.", "[n] · [x] €"), ("Kit formation offert dès 2 inscrites", "janv.", "[n]"), ("Livraison offerte dès [x] €", "terminée", "[n]")]) + "</table></div>", "flex: 1 1 380px")
    camp = panel(t, f'<div style="font-weight: 600; margin-bottom: 10px">Campagne e-mail</div>' + "".join(f'<div style="display: flex; justify-content: space-between; padding: 7px 0; font-size: 13px; border-bottom: 1px solid {t["soft"]}"><span style="color: {t["muted"]}">{a}</span><span>{b}</span></div>' for a, b in [("Expéditeur", "actus@lhpurple.com"), ("Segment", "Inscrites actualités formations"), ("Exclusions", "désinscrites · données santé · notes"), ("Envoi", "programmé · 5 janv. 9:00 (Guadeloupe)")]) + f'<div style="display: flex; gap: 6px; margin-top: 10px">{tbtn(t, "Aperçu mobile")}{tbtn(t, "Envoi test")}{tbtn(t, "Programmer", "primary")}</div>', "flex: 1 1 380px")
    roles = panel(t, f'<div style="font-weight: 600; margin-bottom: 8px">Rôles &amp; accès</div><div style="overflow-x: auto"><table style="width: 100%; min-width: 400px; border-collapse: collapse">' + th(["Droit", "Gérante", "Employée", "Expert-compt."]) +
                  "".join(tr([a, b, c, d]) for a, b, c, d in [("Son planning", "✓", "✓", "—"), ("Planning global", "✓", "—", "—"), ("Annulations, remboursements", "✓", "—", "—"), ("Chiffre d’affaires, exports", "✓", "—", "lecture"), ("Dossiers élèves", "✓", "sur habilitation", "—"), ("Réglages et accès", "✓", "—", "—")]) + f'</table></div><div style="font-size: 12px; color: {t["muted"]}; margin-top: 8px">Comptes nominatifs · double authentification · révocation immédiate</div>', "flex: 1 1 480px")
    body = f'<div style="display: flex; flex-wrap: wrap; gap: 12px">{stock}{promo}</div><div style="display: flex; flex-wrap: wrap; gap: 12px">{roles}{camp}</div>'
    return shell(t, "Boutique & stock", "Stock, promos &amp; accès", tb, body, 840)
