"""Convertit les captures PNG d'un modèle (rendu/sortie) en JPG nommés, rangés par format.
Usage : python rendu/export_jpg.py m5   (après python rendu/render2.py m5)"""
import sys
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "rendu" / "sortie"
TITRES = ["01 - Accueil", "02 - Prestations, tarifs et FAQ", "03 - Réservation et liste d'attente",
          "04 - Paiement et confirmations", "05 - Espace cliente", "06 - Consentement semi-permanent",
          "07 - Académie et inscription", "08 - Portail stagiaire et cours en ligne", "09 - Boutique et panier",
          "10 - Agenda équipe et fiche cliente", "11 - Caisse, rapports et comptabilité",
          "12 - Stock, promotions, campagnes et accès"]
SLUGS = ["accueil", "prestations", "reserver", "paiement", "espace", "consentement", "formations",
         "stagiaire", "boutique", "agenda", "caisse", "gestion"]
m = sys.argv[1] if len(sys.argv) > 1 else "m5"
for fmt in ["Téléphone", "Tablette", "Ordinateur"]:
    d = ROOT / "livrables" / f"JPG {m}" / fmt
    d.mkdir(parents=True, exist_ok=True)
    for s, t in zip(SLUGS, TITRES):
        Image.open(SRC / f"{m}-{fmt}-{s}.png").convert("RGB").save(d / f"{t}.jpg", quality=88)
    print("OK", d)
