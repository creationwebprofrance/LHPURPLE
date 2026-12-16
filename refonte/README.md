# LH Purple — refonte (proposition de démonstration)

Site one-page pour LH Purple, studio et académie de cils, sourcils et semi-permanent à Jarry (Guadeloupe).
Indépendant du site Next.js de `site/` : rien n'y est modifié.

En ligne : https://lhpurple-refonte.vercel.app (non indexé).

## Lancer

```powershell
npm install
npm run dev      # http://localhost:5176
npm run build    # dist/
```

## Direction

Modèle 5 « Noir signature » : fond `#0B0A0C`, texte `#F2EEF4`, violet `#A77BE0` ;
titres en Instrument Serif, texte en Instrument Sans, la marque en Italiana.
Un seul univers « satin et lumière » : des objets du métier détourés (pince, palette de cils, goupillon, ruban de satin)
flottent au-dessus de grandes compositions typographiques, et le fond glisse d'une teinte à l'autre au fil des sections.

## Déroulé

1. **Chargement** : compteur, logo, puis un rideau qui découvre la vidéo d'accueil.
2. **Accueil** : vidéo plein écran, titre en grand, pince et palette qui suivent la souris.
3. **Manifeste** : le texte s'allume mot à mot au défilement, chiffres clés.
4. **Le geste** : séquence d'images pilotée par le défilement (isoler, poser, recommencer).
5. **La carte** : vrais tarifs en trois onglets (cils, sourcils, semi-permanent), photo qui suit le pointeur au survol.
6. **Au millimètre près** : les outils flottent à différentes profondeurs (un clic les fait sauter).
7. **Le studio** : Laurence et Chadia, puis une galerie qui défile à l'horizontale.
8. **L'académie** : sessions par territoire.
9. **Avis** (vrais avis clientes) et **réservation** (lien Bookinbeautiful).
10. **Pied de page** révélé sous la page, avec « LH PURPLE » en grand.

Pile : Vite, GSAP + ScrollTrigger, Lenis.

## Médias

Photos, vidéos et objets détourés générés avec Runway (illustrations provisoires, à remplacer par de vraies photos du studio).
Le portrait de Laurence vient d'Instagram, le logo de `logo/`.

Les originaux vont dans `raw/` (ignoré par git) ; `npm run media` produit `public/media/` et `public/frames/`.

## À valider

- Dates des sessions de l'académie (« Date à venir »).
- Réservation : lien Bookinbeautiful de la bio Instagram.
- Textes du manifeste et des légendes : rédaction proposée, à relire avec Laurence.
