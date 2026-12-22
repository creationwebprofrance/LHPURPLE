import Link from "next/link";
import { lienReservation, prestations, type Categorie } from "../../../lib/prestations";
import styles from "./Catalogue.module.css";

export default function Tarifs({ categorie }: { categorie: Categorie["nom"] }) {
  return (
    <div className={styles.list}>
      {prestations[categorie].map(([nom, duree, prix]) => (
        <Link href={lienReservation(nom)} key={nom}>
          <span>{nom}</span><span>{duree}</span><span>{prix}</span>
        </Link>
      ))}
    </div>
  );
}
