import type { Metadata } from "next";
import Image from "next/image";
import { aCompleter, reservation } from "../../../lib/contenu";
import { remplissage } from "../../../lib/prestations";
import Catalogue from "./Catalogue";
import Faq from "./Faq";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Prestations & tarifs" };

export default function Prestations() {
  const [nom, duree, prix] = remplissage;

  return (
    <div className="wrap">
      <Catalogue faq={<Faq />}>
        <aside className={`card ${styles.sheet}`} aria-labelledby="soin">
          <div className={`photo ${styles.photo}`}>
            <Image src="/images/gen-wispy.jpg" alt="Pose wispy, détail des cils" fill
              sizes="(min-width: 1100px) 400px, (min-width: 700px) 50vw, 100vw" />
          </div>
          <p>FICHE PRESTATION</p>
          <h2 id="soin">{nom.split(" (")[0]}</h2>
          <div className={styles.price}>
            <span>{duree.replace("–", " – ")}</span>
            <strong>{prix} TTC</strong>
            <span>acompte {aCompleter.acompte} €</span>
          </div>
          <div className={styles.rule}>
            <strong>Réservable en ligne seulement si</strong> votre pose a été faite chez LH-PURPLE il y a moins de 3 semaines. Sinon, choisissez une pose complète.
          </div>
          <ul>
            <li>Venir sans maquillage sur les yeux</li>
            <li>Au moins 40 à 50 % des extensions encore en place</li>
            <li>Poses réalisées ailleurs : non remplies</li>
          </ul>
          <a className="button" href={reservation} target="_blank" rel="noopener noreferrer">Réserver ce soin →</a>
        </aside>
      </Catalogue>
    </div>
  );
}
