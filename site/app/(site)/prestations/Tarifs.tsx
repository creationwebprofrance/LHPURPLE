import Link from "next/link";
import { lienReservation, prestationChoisie, prestations, type Categorie } from "../../../lib/prestations";
import styles from "./Catalogue.module.css";

export default function Tarifs({ categorie }: { categorie: Categorie["nom"] | "Conseil" }) {
  const conseil = prestationChoisie("conseil");
  const lignes = categorie === "Conseil" ? (conseil ? [conseil] : []) : prestations[categorie];
  return (
    <ul className={styles.list}>
      {lignes.map(([nom, duree, prix]) => (
        <li key={nom}>
          <Link href={lienReservation(categorie === "Conseil" ? "Conseil" : nom)}>
            <span>{nom}</span>
            <span>{duree}</span>
            <strong>{prix}</strong>
          </Link>
        </li>
      ))}
    </ul>
  );
}
