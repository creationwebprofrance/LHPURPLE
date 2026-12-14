export type Prestation = readonly [nom: string, duree: string, prix: string];

export const prestations = {
  Lashes: [
    ["Extensions naturelles", "1h30", "55 €"],
    ["Pose mixte", "1h30", "75 €"],
    ["Volume russe", "1h30", "90 €"],
    ["Mega volume russe", "2h", "100 €"],
    ["Wispy / Kim K", "2h", "110 €"],
    ["Rehaussement de cils", "1h", "55 €"],
    ["Remplissage cil à cil ou mixte (−3 sem.)", "1h–1h30", "50 €"],
    ["Dépose", "30 min", "10 €"],
  ],
  Brows: [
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
export const conseil = "Prenez un rendez-vous conseil (10 €, déduit de la prestation).";
export const remplissage = prestations.Lashes[6];
