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
Un motif propre à la marque, « la ligne du regard » : un trait fin, comme un trait d'eye-liner, qui s'ouvre comme une paupière.
Il revient à l'ouverture, dans l'apparition des photos et dans le pied de page. Le fond glisse d'une teinte à l'autre au fil des sections.

## Déroulé

1. **Ouverture** : un trait violet se tire pendant le chargement, puis l'écran s'ouvre le long de ce trait sur la vidéo.
2. **Accueil** : vidéo plein écran et titre en grand.
3. **Manifeste** : le texte s'allume mot à mot au défilement, chiffres clés.
4. **Le geste** : séquence d'images pilotée par le défilement (isoler, poser, recommencer).
5. **La carte** : vrais tarifs en trois onglets (cils, sourcils, semi-permanent).
6. **Le matériel** : nature morte (pince, plateau de cils, goupillon sur un ruban de satin), légendée comme une planche.
7. **Le studio** : Laurence et Chadia, puis un triptyque cils / sourcils / semi-permanent dont chaque photo s'ouvre à partir d'une ligne.
8. **L'académie** : sessions par territoire.
9. **Avis** (vrais avis clientes) et **réservation** (lien Bookinbeautiful).
10. **Pied de page** : le trait de l'ouverture revient de part et d'autre du logo.

L'en-tête prend la teinte de la section qu'il recouvre, avec un fil violet qui suit la lecture. Curseur du système, sans effet.

Pile : Vite, GSAP + ScrollTrigger, Lenis.

## Médias

Photos, vidéos et objets détourés générés avec Runway (illustrations provisoires, à remplacer par de vraies photos du studio).
Le portrait de Laurence vient d'Instagram, le logo de `logo/`.

Les originaux vont dans `raw/` (ignoré par git) ; `npm run media` produit `public/media/` et `public/frames/`.

## À valider

- Dates des sessions de l'académie (« Date à venir »).
- Réservation : lien Bookinbeautiful de la bio Instagram.
- Textes du manifeste et des légendes : rédaction proposée, à relire avec Laurence.
