"use client";

import Link from "next/link";
import styles from "./page.module.css";
import { useSearchParams } from "next/navigation";
import { prestationChoisie } from "../../../lib/prestations";

export default function Selection() {
  const slug = useSearchParams().get("prestation");
  const choix = prestationChoisie(slug);
  if (!choix) return null;
  const [nom, duree, prix] = choix;
  return (
    <div className={styles.selection}>
      <p>Votre choix</p>
      <strong>{nom}</strong>
      <p>{duree && <>{duree} · </>}{prix}</p>
      <Link className="texte-lien" href="/prestations#tarifs">Changer</Link>
    </div>
  );
}
