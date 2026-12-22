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

## Parcours client

```text
/ → /prestations → /prestations/{cils,sourcils,semi-permanent}
                 → /prestations#faq
Chaque tarif → /reserver?prestation=<slug> → Book in Beautiful
/ → /studio → /contact → /reserver
/ → /academie ou /boutique → /contact
```

Les trois fiches sont générées avec `generateStaticParams`. La réservation reste statique. Seul le rappel du choix lit la requête côté client sous Suspense. Une valeur inconnue est ignorée. Le lien externe ouvre la page de Laurence dans un nouvel onglet, sans transmettre le choix. Le rendez-vous conseil n’a pas de durée renseignée.

Les liens historiques `/#carte`, `/#studio`, `/#academie`, `/#contact` et `/#reserver` restent sur l’accueil. Aucune route existante n’a changé.

## Structure

- `app/layout.tsx` charge les polices et conserve le panier entre les pages. Les groupes entre parenthèses ne changent aucune URL.
- `app/(accueil)/` sert uniquement `/`. Le JSX de la page et la carte sont prérendus. `Accueil.tsx` gère GSAP, ScrollTrigger, Lenis et le rideau du menu mobile. Les styles de `refonte.css` sont limités à `.refonte`.
- `app/(site)/layout.tsx` et `app/not-found.tsx` utilisent `app/SiteFrame.tsx` pour afficher les mêmes composants `Header.tsx` et `Footer.tsx` que l’accueil. Le contrôleur clavier et focus est dans `app/menu.ts`. Les styles partagés sont dans `app/globals.css` et les blocs de parcours dans `app/Parcours.tsx`.
- `app/(site)/prestations/` contient le catalogue filtrable, la fiche de remplissage et la FAQ avec recherche. Les fiches et le catalogue partagent Tarifs et Faq.
- `app/(site)/academie/` affiche les sessions filtrées par destination, les financements et le questionnaire désactivé. Les demandes passent par Instagram.
- `app/(site)/boutique/` affiche le catalogue filtrable et le panier. Un clic sur un produit disponible ajoute une unité. Le panier et le mode de retrait ou de livraison sont mémorisés dans le navigateur sous `lhpurple.panier`. Sans stockage local, ils restent en mémoire pendant la navigation.
- Le pied de page dessert `/mentions-legales`, `/confidentialite` et `/cgv`. La page 404 commune couvre notamment `/espace`. Seul le dernier bouton de /reserver ouvre Book in Beautiful via `reservation` dans `lib/contenu.ts`.
- `lib/prestations.ts` reprend les 17 lignes de SERV, les catégories et la construction des slugs. Les textes partagés et les valeurs à compléter sont dans `lib/contenu.ts`, `lib/formations.ts` et `lib/boutique.ts`.
- `public/images/` et `public/logo/` contiennent les copies locales des visuels.
- Les médias de l’accueil sont dans `public/media/`. Les 96 images WebP de chaque séquence sont dans `public/frames/`. Seul le format adapté à la largeur initiale (mobile jusqu’à 820 px inclus) est demandé à l’approche du Geste.

## Vérifier le parcours

- À 375 px, tester le menu, la fermeture avec Échap, le retour du focus, le panier et les liens de la 404.
- Suivre un tarif depuis l’accueil et une fiche. Comparer `/reserver?prestation=brow-lift` et `/reserver?prestation=inconnue`. Vérifier le récapitulatif puis la sortie vers Book in Beautiful.

## Vérifier l’accueil

- Ouvrir une nouvelle session sur `/`. L’ouverture est limitée à six secondes. La clé de session `lhpurple.accueil` évite de la rejouer au retour depuis une page interne.
- Tester les liens directs `/#carte`, `/#contact` et `/#reserver`. Ils passent l’ouverture. Vérifier aussi le lien Contact du pied de page interne, les retours navigateur et la 404.
- Tester les sélections rapides de tarifs, les flèches gauche et droite, Début et Fin. Sur téléphone, vérifier la circulation du focus et Échap dans le menu.
- Avec réduction des animations, contrôler les trois étapes et les deux avis statiques. Sans JavaScript, les tarifs Cils doivent rester lisibles.

## Avant publication

- Confirmer les dates, les places, les durées, les kits, les financements, les tarifs et les acomptes. Compléter les réponses de FAQ sur les kits et les financements, le retrait et la livraison.
- Remplacer les illustrations provisoires `gen-*`, obtenir le logo haute définition. Vérifier la destination de l’itinéraire.
- Compléter et faire valider les pages légales, notamment le seuil de 24 h repris de la FAQ, les durées de conservation et les conditions de retour.
- Confirmer références, prix, stocks et frais de livraison. Les quantités sont modifiables sans contrôle de stock réel. Le total reste provisoire. Le code promo et la commande sont désactivés.
- Raccorder les inscriptions, la liste d’attente et les commandes. Créer les espaces cliente et élève et le consentement. Le paiement en ligne est reporté.
