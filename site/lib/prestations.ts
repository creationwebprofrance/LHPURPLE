export type Prestation = readonly [nom: string, duree: string, prix: string];

export const prestations = {
  Cils: [
    ["Extensions naturelles", "1h30", "55 €"],
    ["Pose mixte", "1h30", "75 €"],
    ["Volume russe", "1h30", "90 €"],
    ["Mega volume russe", "2h", "100 €"],
    ["Wispy / Kim K", "2h", "110 €"],
    ["Rehaussement de cils", "1h", "55 €"],
    ["Remplissage cil à cil ou mixte (−3 sem.)", "1h–1h30", "50 €"],
    ["Dépose", "30 min", "10 €"],
  ],
  Sourcils: [
    ["Brow lift", "1h", "50 €"],
    ["Épilation pince + teinture", "30 min", "25 €"],
    ["Teinture sourcils", "30 min", "15 €"],
    ["Épilation à la pince", "30 min", "10 €"],
  ],
  "Semi-permanent": [
    ["Microblading", "2h", "220 €"],
    ["Microshading", "2h", "250 €"],
    ["Eye-liner", "2h", "170 €"],
    ["Ras de cils", "1h30", "150 €"],
    ["Cover ancien tracé", "2h30", "300 €"],
  ],
} as const satisfies Record<string, readonly Prestation[]>;

// L’introduction mentionne le conseil séparément du catalogue SERV.
const prixConseil = "10 €";
export const conseil = "Prenez un rendez-vous conseil (" + prixConseil + ", déduit de la prestation).";
export const remplissage = prestations.Cils[6];

export const categories = [
  { nom: "Cils", slug: "cils", image: "/media/hero_eye.jpg", alt: "Gros plan d’un regard en extensions de cils" },
  { nom: "Sourcils", slug: "sourcils", image: "/media/browlift.jpg", alt: "Gros plan d’un sourcil restructuré" },
  { nom: "Semi-permanent", slug: "semi-permanent", image: "/media/microblading.jpg", alt: "Microblading en cours, poil à poil" },
] as const;

export type Categorie = typeof categories[number];
export const lienCategorie = (categorie: Categorie) => "/prestations/" + categorie.slug;

function slugPrestation(nom: string) {
  return nom.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export const lienReservation = (nom: string) => "/reserver?prestation=" + slugPrestation(nom);
export const preparation = "Venir sans maquillage sur les yeux.";
export const conditions = "Au moins 40 à 50 % des extensions encore en place. Les poses réalisées ailleurs ne sont pas remplies.";
export const acompte = "Il réserve votre créneau. Il est non remboursable en cas d’annulation ou de modification moins de 24 h avant le rendez-vous.";

export function prestationChoisie(slug: string | null): Prestation | undefined {
  if (slug === slugPrestation("Conseil")) return ["Rendez-vous conseil", "", prixConseil];
  return Object.values(prestations).flat().find(([nom]) => slugPrestation(nom) === slug);
}
