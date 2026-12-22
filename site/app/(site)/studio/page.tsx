import Image from "next/image";
import Link from "next/link";
import { adresse, avis } from "../../../lib/contenu";
import { Suite, Titre } from "../../Parcours";

export const metadata = { title: "Le studio · Laurence et Chadia à Jarry" };

export default function Studio() {
  return (
    <>
      <Titre etiquette="Le studio · Jarry" titre="Laurence" accent="& Chadia" />
      <div className="wrap px duo">
        <div className="photo"><Image src="/media/laurence.jpg" alt="Laurence au travail" fill loading="eager" sizes="(min-width: 700px) 50vw, 100vw" /></div>
        <div className="prose">
          <h2>Le regard, rien que le regard</h2>
          <p>Laurence, esthéticienne spécialisée dans la beauté du regard, a fondé LH Purple il y a dix ans. Chadia, formée par elle, applique les mêmes protocoles.</p>
          <p>Au studio, on prend le temps d’écouter, de mesurer, puis de poser ce qui vous ressemble.</p>
          <Link className="texte-lien" href="/prestations">Découvrir les prestations →</Link>
        </div>
      </div>
      <section className="clair">
        <div className="wrap px duo">
          <div className="prose">
            <h2>Un fauteuil, <em>et tout votre temps.</em></h2>
            <p>Boissons offertes, fauteuil confortable.</p>
            <p>{adresse.join(", ")}</p>
            <Link className="texte-lien" href="/contact">Horaires et itinéraire →</Link>
          </div>
          <div className="photo"><Image src="/media/studio.jpg" alt="Le fauteuil du studio sous la ring light" fill sizes="(min-width: 700px) 50vw, 100vw" /></div>
        </div>
      </section>
      <section className="wrap px espace">
        <h2>Elles en parlent</h2>
        <div className="duo">
          {avis.map(([nom, date, texte]) => (
            <figure className="avis" key={nom}>
              <blockquote>{texte}</blockquote>
              <figcaption>{nom} · {date}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Suite titre="Votre rendez-vous à Jarry" />
    </>
  );
}
