"use client";

import { useSearchParams } from "next/navigation";
import { prestationChoisie } from "../../../lib/prestations";

export default function Selection() {
  const slug = useSearchParams().get("prestation");
  const choix = prestationChoisie(slug);
  if (!choix) return null;
  const [nom, duree, prix] = choix;
  return <p className="selection">Votre choix · <strong>{nom}</strong>{duree && " · " + duree} · {prix}</p>;
}
