import { Suite } from "../../Parcours";
import type { Metadata } from "next";
import Link from "next/link";
import { adresse, instagram } from "../../../lib/contenu";
import styles from "../../legal.module.css";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegales() {
  return (
    <>
      <div className="wrap px">
        <article className={styles.page}>
          <h1>Mentions <em>légales</em></h1>
          <h2>Éditeur</h2>
          <p>Le site lhpurple.com présente les activités du studio et de l’académie LH-PURPLE.</p>
          <p>
            Raison sociale et forme juridique [à compléter]<br />
            Siège social [à compléter]<br />
            Capital social [à compléter]<br />
            SIRET [à compléter]<br />
            Immatriculation [à compléter]<br />
            Numéro de TVA intracommunautaire [à compléter]<br />
            Responsable de la publication [à compléter]
          </p>
          <h2>Contact</h2>
          <p>
            Studio LH-PURPLE, {adresse.join(", ")}, Guadeloupe.<br />
            E-mail [à compléter]<br />
            Téléphone [à compléter]<br />
            <a href={instagram}>@lhpurple.lashesandbrows ↗</a>
          </p>
          <h2>Hébergement</h2>
          <p>Vercel Inc.<br />Adresse [à compléter]<br />Téléphone [à compléter]</p>
          <h2>Propriété intellectuelle</h2>
          <p>Les textes, photographies, logos et autres éléments du site appartiennent à leurs titulaires respectifs. Pour les reproduire ou les diffuser, demandez leur autorisation, sauf exception prévue par la loi.</p>
          <p><Link href="/confidentialite">Confidentialité et cookies</Link></p>
        </article>
      </div>
      <Suite titre="Une question ?" href="/contact" label="Contacter le studio" />
    </>
  );
}
