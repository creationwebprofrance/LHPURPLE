import screens_public as P, screens_admin as A
PUB = [("accueil", "01 · Accueil", P.s_accueil, 4450), ("prestations", "02 · Prestations, tarifs & FAQ", P.s_prestations, 1820),
       ("reserver", "03 · Réservation & liste d’attente", P.s_reserver, 1120), ("paiement", "04 · Paiement & confirmations", P.s_paiement, 1220),
       ("espace", "05 · Espace cliente", P.s_espace, 1440), ("consentement", "06 · Consentement semi-permanent", P.s_consent, 1460),
       ("formations", "07 · Académie & inscription", P.s_formations, 1860), ("stagiaire", "08 · Portail stagiaire & cours en ligne", P.s_stagiaire, 1560),
       ("boutique", "09 · Boutique & panier", P.s_boutique, 1580)]
ADM = [("agenda", "10 · Agenda équipe & fiche cliente", A.a_agenda, 820), ("caisse", "11 · Caisse, rapports & comptabilité", A.a_caisse, 780),
       ("gestion", "12 · Stock, promos, campagnes & accès", A.a_gestion, 840)]
