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
Le fond glisse d'une teinte à l'autre au fil des sections. L'en-tête prend la teinte de la section qu'il recouvre, avec un fil violet qui suit la lecture.

## Déroulé

1. **Ouverture** : le nom et la progression réelle du chargement.
2. **La visite** : un seul mouvement de caméra dans le salon, piloté par le défilement.
   - la façade : les portes s'ouvrent seules, le titre est posé devant ;
   - le salon en vue large : trois repères mènent aux prestations, à l'académie et au studio (trois boutons sur téléphone) ;
   - le lit de soin : les **prestations**, vrais tarifs en trois onglets ;
   - la table de formation : l'**académie**, sessions par territoire ;
   - le néon : le **studio**, Laurence et Chadia.
3. **Manifeste** : le texte s'allume mot à mot, chiffres clés.
4. **Le geste** : séquence d'images pilotée par le défilement.
5. **Le matériel**, puis le triptyque cils / sourcils / semi-permanent.
6. **Avis** (vrais avis clientes) et **réservation** (lien Bookinbeautiful), pied de page.

La caméra ne bouge qu'entre deux arrêts : rien ne bouge derrière un texte en cours de lecture.
À chaque arrêt, l'image du film laisse place à l'original en 2720 × 1530 ; pendant les mouvements, les images gardent la définition des vidéos (1080p).

Sur téléphone et tablette tenus debout, la mise en scène est différente : la pièce se parcourt en glissant le doigt à gauche et à droite (table, néon, lit), puis l'image occupe le haut de l'écran et le texte vient dessous, sur son propre fond.

- `src/visit.js` : position du film selon le défilement, dessin, repères, plongée au clic.
- `scripts/visit.mjs` (`npm run visit`) : fabrique `public/visit/` depuis `raw/salon/`. Les nombres d'images (`CLIP`) et les cadrages des images de téléphone (`CUT`) doivent rester les mêmes dans les deux fichiers.

Pile : Vite, GSAP + ScrollTrigger, Lenis.

## Médias

Photos, vidéos et objets détourés générés avec Runway (illustrations provisoires, à remplacer par de vraies photos du studio).
Le portrait de Laurence vient d'Instagram, le logo de `logo/`.

Les originaux vont dans `raw/` (ignoré par git) ; `npm run media` produit `public/media/` et `npm run geste` produit `public/frames/`.

Le salon de la visite est généré d'après trois photos du vrai salon. La façade, les portes et la table de formation ne figurent pas sur ces photos : elles sont imaginées.

## À valider

- Façade et table de formation imaginées : à remplacer si Laurence fournit des photos.
- Dates des sessions de l'académie (« Date à venir »).
- Réservation : lien Bookinbeautiful de la bio Instagram.
- Textes du manifeste et des légendes : rédaction proposée, à relire avec Laurence.
