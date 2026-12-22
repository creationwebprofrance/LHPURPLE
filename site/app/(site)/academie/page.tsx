import { Suite } from "../../Parcours";
import type { Metadata } from "next";
import Image from "next/image";
import { instagram } from "../../../lib/contenu";
import { inscription } from "../../../lib/formations";
import Sessions from "./Sessions";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Académie 2027" };

const funding = [
  ["Personnel", "échéancier possible"],
  ["Entreprise", "devis et convention"],
  ["CPF", "si session éligible ↗"],
];
const questions = [
  ["Votre niveau", "Débutante"],
  ["Objectif", "Me lancer à mon compte"],
  ["Kit", "Avec kit"],
];

export default function Academie() {
  return (
    <>
      <header className={`wrap px ${styles.opening}`}>
        <div className={`photo ${styles.training}`}>
          <Image src="/media/academie.jpg" alt="Table de formation, deux stagiaires s’exercent sur des têtes d’entraînement"
            fill preload loading="eager" sizes="(max-width: 719px) 94vw, (min-width: 1440px) 648px, 45vw" />
        </div>
        <div className={styles.program}>
          <p className="etiquette">Formations · Laurence</p>
          <h1>Académie <em>2027</em></h1>
          <p>Extensions de cils, browlift et teinture, transmis par Laurence.</p>
          <ul aria-label="Territoires">
            {["Guadeloupe", "Martinique", "Guyane", "La Réunion", "Sénégal"].map(lieu => (
              <li key={lieu}>{lieu}</li>
            ))}
          </ul>
        </div>
      </header>
      <div className="clair">
        <div className="wrap px">
          <Sessions />
          <div className={styles.info}>
            <section>
              <h2>Financement</h2>
              <dl>
                {funding.map(([name, detail]) => (
                  <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
            </section>
            <form aria-labelledby="questions" aria-disabled="true">
              <h2 id="questions">Questionnaire <em>d’entrée</em></h2>
              {questions.map(([label, value]) => (
                <label key={label}>{label}<select disabled><option>{value}</option></select></label>
              ))}
              <small>{inscription}</small>
            </form>
          </div>
        </div>
        <section className={styles.online}>
          <div className="wrap px">
            <h2>Parcours en ligne</h2>
            <p><strong>Bientôt</strong> · Vidéos, fiches, quiz et devoirs corrigés.</p>
            <a className="button ghost" href={instagram}>Être prévenue</a>
          </div>
        </section>
      </div>
      <Suite titre={<>Une question sur <em>les formations ?</em></>} label="Contactez-nous" href="/contact" />
    </>
  );
}
