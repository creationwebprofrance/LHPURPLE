import Image from "next/image";
import Link from "next/link";
import { adresse, avis, horaires } from "../../../lib/contenu";
import { Suite } from "../../Parcours";
import styles from "./page.module.css";

export const metadata = { title: "Le studio · Laurence et Chadia à Jarry" };

export default function Studio() {
  return (
    <>
      <header className={`wrap px ${styles.studio}`}>
        <p className="etiquette">Le studio · Jarry</p>
        <h1>Un fauteuil, <em>et tout votre temps.</em></h1>
        <div className={`photo ${styles.room}`}>
          <Image src="/media/studio.jpg" alt="Le fauteuil du studio sous la ring light et le néon en forme de cils"
            fill loading="eager" preload sizes="(min-width: 1440px) 1348px, 94vw" />
        </div>
        <p>Boissons offertes, fauteuil confortable.</p>
      </header>
      <section className={`wrap px ${styles.team}`}>
        <Image src="/media/laurence.jpg" alt="Laurence au travail" width={326} height={587}
          sizes="(max-width: 679px) 48vw, (min-width: 1360px) 300px, 22vw" />
        <div className="prose">
          <h2>Laurence <em>& Chadia</em></h2>
          <p>Le regard, rien que le regard</p>
          <p>Laurence, esthéticienne spécialisée dans la beauté du regard, a fondé LH Purple il y a dix ans. Chadia, formée par elle, applique les mêmes protocoles.</p>
          <p>Au studio, on prend le temps d’écouter, de mesurer, puis de poser ce qui vous ressemble.</p>
          <Link className="texte-lien" href="/prestations">Découvrir les prestations →</Link>
        </div>
      </section>
      <div className="clair">
        <section className={`wrap px ${styles.reviews}`}>
          <h2>Elles en parlent</h2>
          {avis.map(([nom, date, texte]) => (
            <figure key={nom}>
              <blockquote>{texte}</blockquote>
              <figcaption>{nom} · {date}</figcaption>
            </figure>
          ))}
        </section>
        <section className={`wrap px ${styles.visit}`}>
          <h2>Le studio <em>à Jarry</em></h2>
          <div>
            <address>{adresse[0]}<br />{adresse[1]}</address>
            <Link className="texte-lien" href="/contact">Horaires et itinéraire →</Link>
          </div>
          <div>{horaires.map(line => <p key={line}>{line}</p>)}</div>
        </section>
      </div>
      <Suite titre={<>Votre rendez-vous <em>à Jarry</em></>} />
    </>
  );
}
