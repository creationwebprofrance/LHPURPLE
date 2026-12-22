import { adresse, horaires, instagram, itineraire } from "../../../lib/contenu";
import { Suite, Titre } from "../../Parcours";

export const metadata = { title: "Contact · Adresse et horaires à Jarry" };

export default function Contact() {
  return (
    <>
      <Titre etiquette="Contact · Guadeloupe" titre="Nous trouver" accent="à Jarry" />
      <section className="clair">
        <div className="wrap px duo">
          <div className="prose">
            <h2>Le studio</h2>
            <p>{adresse[0]}<br />{adresse[1]}<br />Guadeloupe</p>
            <a className="texte-lien" href={itineraire}>Itinéraire sur Google Maps ↗</a>
          </div>
          <div className="prose">
            <h2>Horaires</h2>
            <div>{horaires.map(line => <p key={line}>{line}</p>)}</div>
            <a className="texte-lien" href={instagram}>Nous écrire sur Instagram ↗</a>
          </div>
        </div>
      </section>
      <Suite titre="Prendre rendez-vous" />
    </>
  );
}
