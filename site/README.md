# LH-PURPLE · Noir signature

Depuis la racine du dépôt, avec Node.js et npm installés, lancer

```sh
cd site
npm install
npm run dev
```

Ouvrir [l’accueil](http://localhost:3000) ou [les prestations](http://localhost:3000/prestations).
Le premier lancement et la compilation nécessitent un accès aux polices Google.
Après un déplacement de routes, lancer `npx next typegen` pour actualiser les types locaux, puis `npx tsc --noEmit` (ou `npm run lint`).
Pour la production, lancer `npm run build` puis `npm start`.

## Structure

- `app/layout.tsx` charge les polices et conserve le panier entre les pages. Les groupes entre parenthèses ne changent aucune URL.
- `app/(accueil)/` sert uniquement `/`. Le JSX de la page et la carte sont prérendus. `Accueil.tsx` gère GSAP, ScrollTrigger, Lenis et le menu mobile. Les styles de `refonte.css` sont limités à `.refonte`.
- `app/(site)/layout.tsx` et `app/not-found.tsx` utilisent `app/SiteFrame.tsx` pour afficher l’en-tête et le pied de page des pages internes.
- `app/(site)/prestations/` contient le catalogue filtrable, la fiche de remplissage et la FAQ avec recherche. Chaque composant a son module CSS.
- `app/(site)/academie/` affiche les sessions filtrées par destination, les financements et le questionnaire désactivé. Les demandes passent par Instagram.
- `app/(site)/boutique/` affiche le catalogue filtrable et le panier. Un clic sur un produit disponible ajoute une unité. Le panier et le mode de retrait ou de livraison sont mémorisés dans le navigateur sous `lhpurple.panier`. Sans stockage local, ils restent en mémoire pendant la navigation.
- Le pied de page dessert `/mentions-legales`, `/confidentialite` et `/cgv`. La page 404 commune couvre notamment `/espace`. Les liens de réservation ouvrent Bookinbeautiful dans un nouvel onglet via `reservation` dans `lib/contenu.ts`.
- `lib/prestations.ts` reprend les 17 lignes de SERV. Les textes partagés et les valeurs à compléter sont dans `lib/contenu.ts`, `lib/formations.ts` et `lib/boutique.ts`.
- `public/images/` et `public/logo/` contiennent les copies locales des visuels.
- Les médias de l’accueil sont dans `public/media/`. Les 96 images WebP de chaque séquence sont dans `public/frames/`. Seul le format adapté à la largeur initiale (mobile jusqu’à 820 px inclus) est demandé à l’approche du Geste.

## Vérifier l’accueil

- Ouvrir une nouvelle session sur `/`. L’ouverture est limitée à six secondes. La clé de session `lhpurple.accueil` évite de la rejouer au retour depuis une page interne.
- Tester les liens directs `/#carte`, `/#contact` et `/#reserver`. Ils passent l’ouverture. Vérifier aussi le lien Contact du pied de page interne, les retours navigateur et la 404.
- Tester les sélections rapides de tarifs, les flèches gauche et droite, Début et Fin. Sur téléphone, vérifier la circulation du focus et Échap dans le menu.
- Avec réduction des animations, contrôler les trois étapes et les deux avis statiques. Sans JavaScript, les tarifs Cils doivent rester lisibles.

## Avant publication

- Confirmer les dates, les places, les durées, les kits, les financements, les tarifs et les acomptes. Rédiger les cinq réponses de FAQ absentes des maquettes.
- Remplacer les illustrations provisoires `gen-*`, obtenir le logo haute définition. Vérifier la destination de l’itinéraire.
- Compléter et faire valider les pages légales, notamment le seuil de 24 h repris de la FAQ, les durées de conservation et les conditions de retour.
- Confirmer références, prix, stocks et frais de livraison. Les quantités sont modifiables sans contrôle de stock réel. Le total reste provisoire. Le code promo et la commande sont désactivés.
- Raccorder la newsletter, les inscriptions, la liste d’attente et les commandes. Créer les espaces cliente et élève et le consentement. Le paiement en ligne est reporté.
