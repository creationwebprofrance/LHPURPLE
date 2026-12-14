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
- `lib/prestations.ts` reprend les 17 lignes de SERV. `lib/contenu.ts` rassemble les textes communs et les valeurs à compléter.
- `public/images/` et `public/logo/` contiennent les copies locales des visuels.

## Avant publication

- Confirmer les dates, les places, l’acompte et les tarifs de détatouage. Rédiger les cinq réponses de FAQ absentes des maquettes.
- Remplacer les illustrations provisoires `gen-*`, compléter la galerie Formations et obtenir le logo haute définition. Vérifier la destination de l’itinéraire.
- Raccorder la newsletter, actuellement désactivée, et les rubriques juridiques du pied de page.
- Créer ultérieurement la réservation, l’académie, la boutique, l’espace cliente et le consentement. Le paiement en ligne est reporté.
