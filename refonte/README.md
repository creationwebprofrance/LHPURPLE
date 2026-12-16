# LH Purple — refonte (proposition de démonstration)

Site one-page immersif pour LH Purple, studio cils, sourcils et semi-permanent à Jarry (Guadeloupe).
Indépendant du site Next.js de `site/` : rien n'y est modifié.

## Lancer

```powershell
npm install
npm run dev      # http://localhost:5176
npm run build    # dist/
```

## Ce qu'il y a dedans

- **Ouverture** : une paupière se dessine, les cils se posent un à un, puis l'œil s'ouvre sur l'accueil.
- **Accueil** : vidéo d'un œil dans une nuit violette (Three.js) ; une ring light suit la souris ou le doigt.
- **Cil à cil** : le geste de pose en séquence d'images, piloté par le défilement.
- **Simulateur** (`src/eye.js`) : chaque style de cils redessine l'œil avec son vrai prix ; les cils plient au passage du pointeur.
- **Sourcils** (`src/brow.js`) : sourcil dessiné en direct en brow lift, microblading ou microshading.
- Tarifs (vraie grille de `lib/prestations.ts`), studio avec néon, galerie en anneau, académie en cartes d'embarquement, boutique, avis, contact, pied de page qui se referme comme une paupière.

Pile : Vite, GSAP + ScrollTrigger, Lenis, Three.js. Polices : Italiana, Bodoni Moda, Manrope, Sacramento.

## Médias

Photos et vidéos générées avec Runway (illustrations provisoires, à remplacer par de vraies photos du studio).
Le portrait de Laurence vient d'Instagram, le logo de `logo/`.

Les originaux vont dans `raw/` (ignoré par git) ; `npm run media` produit `public/media/` et `public/frames/`.

## À valider

- Typographie et fonds différents du modèle 5 (logo et violet `#A77BE0` conservés).
- Dates de l'académie « À venir ».
- Réservation : lien Bookinbeautiful de la bio Instagram.
