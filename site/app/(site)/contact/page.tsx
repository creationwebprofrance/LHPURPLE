import Image from "next/image";
import { adresse, instagram, itineraire } from "../../../lib/contenu";
import { Suite } from "../../Parcours";
import Horaires from "./Horaires";
import styles from "./page.module.css";

export const metadata = { title: "Contact · Adresse et horaires à Jarry" };

export default function Contact() {
  const [lieu, rue] = adresse[0].split(", ");
  return (
    <>
      <header className={`wrap px ${styles.sign}`}>
        <p className="etiquette">Contact · Nous trouver à Jarry</p>
        <h1>{lieu}, <em>{rue}</em></h1>
        <p>{adresse[1]}, Guadeloupe</p>
        <a className="button" href={itineraire}>Itinéraire sur Google Maps <span aria-hidden="true">↗</span></a>
      </header>
      <section className={`wrap px ${styles.visit}`} aria-label="Le studio">
        <div className={`photo ${styles.room}`}>
          <Image src="/media/studio.jpg" alt="Le fauteuil et le néon violet du studio à Jarry" fill
            sizes="(max-width: 759px) 94vw, (min-width: 1440px) 680px, 47vw" />
        </div>
        <div>
          <h2>Horaires</h2>
          <Horaires />
          <a className="texte-lien" href={instagram}>Nous écrire sur Instagram ↗</a>
        </div>
      </section>
      <Suite titre={<>Prendre <em>rendez-vous</em></>} />
    </>
  );
}
