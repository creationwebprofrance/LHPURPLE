export const categories = ["Tout", "Colles", "Primers & bonders", "Removers", "Cils", "Accessoires"] as const;

// À compléter avec le studio : références, prix, stocks et frais de livraison.
export const produits = [
  { id: "colle", nom: "Colle pro [référence]", categorie: "Colles", position: "70% 40%", stock: "En stock" },
  { id: "primer", nom: "Primer", categorie: "Primers & bonders", position: "40% 45%", stock: "Plus que [3]" },
  { id: "bonder", nom: "Bonder", categorie: "Primers & bonders", position: "55% 55%", stock: "En stock" },
  { id: "remover", nom: "Remover crème", categorie: "Removers", position: "20% 60%", stock: "Épuisé" },
  { id: "cils", nom: "Boîte de cils 0.07 mixte", categorie: "Cils", position: "25% 30%", stock: "En stock" },
  { id: "mousse", nom: "Mousse nettoyante", categorie: "Accessoires", position: "85% 80%", stock: "En stock" },
] as const;

export const prix = "[PRIX] €";
export const total = "[TOTAL] €";
export const modes = [
  ["Retrait à Jarry", "gratuit"],
  ["Livraison Guadeloupe", "[tarif] €"],
  ["Autres zones desservies", "[tarif] €"],
] as const;
