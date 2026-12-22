import type { Metadata } from "next";
import Image from "next/image";
import { aCompleter } from "../../../lib/contenu";
import Link from "next/link";
import { Suite } from "../../Parcours";
import { categories, lienCategorie, lienReservation, remplissage } from "../../../lib/prestations";
import Catalogue from "./Catalogue";
import Faq from "./Faq";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Prestations & tarifs" };

const tailles = {
  cils: "(min-width: 1440px) 516px, 36vw",
  sourcils: "(min-width: 1440px) 344px, 24vw",
  "semi-permanent": "(min-width: 1440px) 456px, 32vw",
};

export default function Prestations() {
  const [nom, duree, prix] = remplissage;

  return (
    <>
      <header className={`wrap px ${styles.opening}`}>
        <p className="etiquette">La carte</p>
        <h1>Prestations <em>& tarifs</em></h1>
        <nav className={styles.gallery} aria-label="Savoir-faire">
          {categories.map((item, index) => (
            <Link key={item.slug} href={lienCategorie(item)} className="photo">
              <Image src={item.image} alt={item.alt} fill loading="eager" preload={index === 0}
                sizes={`(max-width: 679px) calc(100vw - 40px), ${tailles[item.slug]}`} />
              <span>{item.nom}</span>
            </Link>
          ))}
        </nav>
      </header>
      <div className="clair">
        <div className="wrap px">
          <Catalogue />
          <aside className={styles.sheet} aria-labelledby="soin">
            <div className={`photo ${styles.detail}`}>
              <Image src="/images/gen-wispy.jpg" alt="Pose wispy, détail des cils" fill
                sizes="(max-width: 679px) 72vw, (min-width: 1200px) 440px, 36vw" />
            </div>
            <div className="prose">
              <p>Fiche prestation</p>
              <h2 id="soin">{nom.split(" (")[0]}</h2>
              <div className={styles.price}>
                <span>{duree.replace("–", " – ")}</span>
                <strong>{prix} TTC</strong>
                <span>acompte {aCompleter.acompte} €</span>
              </div>
              <p>
                <strong>Réservable en ligne seulement si</strong> votre pose a été faite chez LH-PURPLE il y a moins de 3 semaines. Sinon, choisissez une pose complète.
              </p>
              <ul>
                <li>Venir sans maquillage sur les yeux</li>
                <li>Au moins 40 à 50 % des extensions encore en place</li>
                <li>Poses réalisées ailleurs : non remplies</li>
              </ul>
              <Link className="button" href={lienReservation(nom)}>Réserver ce soin →</Link>
            </div>
          </aside>
          <Faq />
        </div>
      </div>
      <Suite titre={<>Votre rendez-vous <em>au studio</em></>} />
    </>
  );
}
