# LH-PURPLE — maquettes du site lhpurple.com

Ce dossier reprend le travail fait dans une conversation Claude (décembre 2026). Lis ce fichier en entier avant d'agir.

## Le client et le projet

- **LH-PURPLE** : studio et académie de cils, sourcils et maquillage semi-permanent à Jarry (Guadeloupe), tenu par **Laurence**, avec **Chadia** dans l'équipe.
- Instagram : `@lhpurple.lashesandbrows` (« LH-PURPLE | Lash Academy & Pro »).
- Futur site : **lhpurple.com**. Lucas réalise le site.
- Spécification : `docs/Cahier_des_charges_LH_PURPLE.pdf` (v1.4, 18 pages). Elle couvre la réservation avec acompte (paiement fractionné Alma), les formations et le portail stagiaire avec cours en ligne, la boutique, le consentement pour le semi-permanent et le RGPD, et la partie gestion : agenda d'équipe avec des couleurs de paiement (rouge = rien payé, orange = acompte versé, vert = tout payé), caisse et comptabilité, stock, campagnes et promotions, indicateurs, droits d'accès.

## Où on en est

1. Les maquettes ont été faites en plusieurs « jets ». Le **jet 1** contient les modèles 2 « Luxe sombre » et 3 « Doux et lumineux ». Les modèles 1 « Éditorial » et 4 « Audacieux » ont été écartés.
2. **Modèle retenu : le modèle 5 « Noir signature ».** C'est la base noire du modèle 2 avec les textes et les polices du modèle 3, et le vrai logo :
   - couleurs : fond `#0B0A0C`, surfaces `#151317` / `#1D1A20`, texte `#F2EEF4`, texte secondaire `#A9A2B0`, accent violet `#A77BE0` ;
   - polices : titres en **Instrument Serif italique**, texte courant en **Instrument Sans**, la marque écrite en **Italiana** ;
   - accroche de l'accueil : « Votre regard, *tout en douceur* », puis « Cils, sourcils et semi-permanent à Jarry, Guadeloupe. » ;
   - logo : monogramme LH avec un œil et « PURPLE ». La version claire (`logo/LH-PURPLE-logo-clair.png`) est celle qui va sur fond sombre.
3. 12 écrans par modèle. 9 écrans publics conçus d'abord pour le téléphone et adaptés à la tablette et à l'ordinateur : accueil, prestations et FAQ, réservation et liste d'attente, paiement, espace cliente, consentement, académie et inscription, portail stagiaire, boutique. 3 écrans de gestion conçus pour la tablette : agenda d'équipe et fiche cliente, caisse et rapports, stock / promotions / campagnes / accès.
4. Livraison : pour chaque modèle, des PDF commentés (téléphone, tablette, ordinateur) et des JPG par écran, rangés dans le Google Drive de Lucas, dossier « LH purple ». On y trouve `jet 1/` (modèles 2, 3 et les photos) et `Modèle 5 · Noir signature/`.
5. Les maquettes interactives sont aussi sur la toile Claude Design « Maquettes lhpurple.com » : https://claude.ai/artifact/9hvDqKDyMn9PBWggGn3RBY

## Ce qui reste ouvert

- Le logo d'origine est petit (environ 440 px de large). Demander à Laurence le fichier en haute définition ou en SVG.
- Une partie des photos sont des illustrations provisoires (les fichiers `gen-*.jpg`). Elles sont à remplacer par de vraies photos du studio et de ses réalisations. Les fichiers `ig-*.jpg` sont des captures de son Instagram.
- **Vrai site : `site/`** (Next.js, hébergé sur Vercel, Supabase prévu pour la suite). Pages faites : accueil, prestations (et une page par savoir-faire), studio, académie, boutique, contact, réserver, pages légales ; le parcours est décrit dans `site/README.md`. Restent celles qui demandent Supabase : espace cliente, consentement, portail stagiaire, gestion.
- **Accueil = la refonte de Kilyan** (décision de Lucas, 22/12/2026), portée de `refonte/` (version Vite d'origine, gardée comme référence) vers `site/app/(accueil)/`. Ses styles restent limités à `.refonte`.
- **Réservation** : les boutons mènent à `/reserver`, puis à la page Book in Beautiful de Laurence (constante `reservation` dans `site/lib/contenu.ts`).
- **Paiement en ligne (Stripe, Alma) : en second temps** (décision de Lucas, 14/12/2026). La première version du site se fait sans paiement en ligne ; prévoir le code pour pouvoir l'ajouter ensuite sans tout reprendre.
- Aperçu des maquettes en ligne : https://lhpurple-apercu.vercel.app (projet Vercel `lhpurple-apercu`, construit par `rendu/build_apercu.py`).

## Organisation du dossier

```
generateur/   Python qui écrit les écrans .dc.html (format Claude Design)
  themes.py           thèmes m1 à m5 (m5 = Noir signature, base « m2 »)
  kit.py              briques HTML : page, H, btn, card, topbar, ph (photo)…
  screens_public.py   les 9 écrans publics
  screens_admin.py    les 3 écrans de gestion
  imgs.py             correspondance nom d'image → fichier (images/, logo/)
  gen.py              régénère tous les modèles + canvas.json (anciens jets)
  gen5.py             régénère seulement le modèle 5
rendu/        captures et PDF commentés (Playwright + Chromium)
  render2.py          python rendu/render2.py m5 → rendu/sortie/*.pdf + PNG
  content.py          textes des PDF (but de chaque écran, lien avec le cahier des charges…)
  export_jpg.py       PNG → JPG nommés dans livrables/JPG m5/
maquettes/project/   écrans .dc.html et canvas.json, tels que publiés sur la toile
images/       photos (ig-* = Instagram, gen-* = illustrations provisoires)
logo/         logo d'origine + versions claire, sombre et violette (PNG transparents)
livrables/    PDF du modèle 5
docs/         cahier des charges
```

Les fichiers .dc.html pointent vers des images en `/_blob/...` (stockées sur la toile Claude Design). Pour le rendu local, `imgs.py` et `render2.py` les remplacent par les fichiers de `images/` et `logo/`.

## Commandes (Windows, PowerShell)

```powershell
$env:PYTHONUTF8 = "1"                         # obligatoire : accents dans les fichiers
pip install playwright pillow
python -m playwright install chromium
cd rendu; npm install; cd ..                  # polices @fontsource utilisées pour le rendu
python generateur/gen5.py                     # régénère les écrans du modèle 5
python rendu/render2.py m5                    # PDF + captures dans rendu/sortie/
python rendu/export_jpg.py m5                 # JPG dans livrables/JPG m5/
```

Pour utiliser un Chrome déjà installé : `$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"`.

## Règles de travail

- Lucas écrit en français : réponds en français.
- Ne change pas le modèle 5 (couleurs, polices, logo) sans le lui demander. C'est la direction validée.
- Reprends les vrais tarifs et les vraies prestations déjà présents dans `screens_public.py`, sans en inventer.
