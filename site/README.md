# LH-PURPLE · Noir signature

Depuis la racine du dépôt, avec Node.js et npm installés, lancer

```sh
cd site
npm install
npm run dev
```

Ouvrir [l’accueil](http://localhost:3000) ou [les prestations](http://localhost:3000/prestations).
Le premier lancement et la compilation nécessitent un accès aux polices Google.
Après le premier démarrage, `npm run lint` vérifie les types avec TypeScript.
Pour la production, lancer `npm run build` puis `npm start`.

## Structure

- `app/` contient le cadre commun, les variables du modèle 5, l’accueil et la galerie.
- `app/prestations/` contient le catalogue filtrable, la fiche de remplissage et la FAQ avec recherche. Chaque composant a son module CSS.
- `app/academie/` affiche les sessions filtrées par destination, les financements et le questionnaire désactivé. Les demandes passent par Instagram.
- `app/boutique/` affiche le catalogue filtrable et le panier. Un clic sur un produit disponible ajoute une unité. Le panier et le mode de retrait ou de livraison sont mémorisés dans le navigateur sous `lhpurple.panier`. Sans stockage local, ils restent en mémoire pendant la navigation.
- Le pied de page dessert `/mentions-legales`, `/confidentialite` et `/cgv`. La page 404 commune couvre notamment `/reserver` et `/espace` en attendant leur création.
- `lib/prestations.ts` reprend les 17 lignes de SERV. Les textes partagés et les valeurs à compléter sont dans `lib/contenu.ts`, `lib/formations.ts` et `lib/boutique.ts`.
- `public/images/` et `public/logo/` contiennent les copies locales des visuels.

## Avant publication

- Confirmer les dates, les places, les durées, les kits, les financements, les tarifs et les acomptes. Rédiger les cinq réponses de FAQ absentes des maquettes.
- Remplacer les illustrations provisoires `gen-*`, compléter la galerie Formations et obtenir le logo haute définition. Vérifier la destination de l’itinéraire.
- Compléter et faire valider les pages légales, notamment le seuil de 24 h repris de la FAQ, les durées de conservation et les conditions de retour.
- Confirmer références, prix, stocks et frais de livraison. Les quantités sont modifiables sans contrôle de stock réel. Le total reste provisoire. Le code promo et la commande sont désactivés.
- Raccorder la newsletter, les inscriptions, la liste d’attente et les commandes. Créer la réservation, les espaces cliente et élève et le consentement. Le paiement en ligne est reporté.
