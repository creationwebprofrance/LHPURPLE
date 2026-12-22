export const reservation = "https://lauhpurple.bookinbeautiful.fr/r/4FVSXV";
export const instagram = "https://www.instagram.com/lhpurple.lashesandbrows/";
export const description = "Cils, sourcils et semi-permanent à Jarry, Guadeloupe.";

// À compléter avec le studio avant publication.
export const aCompleter = {
  date: "[JJ] [mois]",
  places: "[N] places",
  acompte: "[ACOMPTE]",
  faq: "Réponse à compléter.",
  detatouage: "Tarifs de détatouage à compléter.",
} as const;

export const navigation = [
  ["/prestations", "Prestations"],
  ["/studio", "Le studio"],
  ["/academie", "Académie"],
  ["/boutique", "Boutique"],
  ["/contact", "Contact"],
  ["/reserver", "Réserver"],
] as const;

export const legal = [
  ["/mentions-legales", "Mentions légales"],
  ["/cgv", "CGV"],
  ["/confidentialite", "Confidentialité"],
] as const;

export const adresse = ["Z.A Maya Hall, rue Henri Becquerel", "Jarry, 97122 Baie-Mahault"];
export const horaires = ["Lundi – vendredi · 9 h – 18 h", "Samedi · 9 h – 17 h", "Dimanche · fermé"];
export const itineraire = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(adresse.join(", ") + ", Guadeloupe");
export const avis = [
  ["Tatiana L.", "19 septembre", "« Une prestation maîtrisée, des conseils et explications précis pour me guider en tant que cliente. »"],
  ["Valerie H.", "9 septembre", "« Très bon accueil, lieu propre. Travail sérieux et résultats magnifiques. »"],
] as const;
