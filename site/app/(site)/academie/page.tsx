import { Suite, Titre } from "../../Parcours";
import type { Metadata } from "next";
import Image from "next/image";
import { instagram } from "../../../lib/contenu";
import { inscription } from "../../../lib/formations";
import badge from "../../Badge.module.css";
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
      <Titre etiquette="Formations · Laurence" titre="Académie" accent="2027" />
      <div className={styles.hero}>
        <div className="wrap px">
          <p>Extensions de cils, browlift et teinture, transmis par Laurence. Guadeloupe, Martinique, Guyane, La Réunion, Sénégal.</p>
          <div className={`photo ${styles.photo}`}>
            <Image src="/images/gen-academie.jpg" alt="Session de formation, pratique sur têtes d’entraînement"
              fill sizes="(min-width: 1200px) 1088px, 100vw" preload />
          </div>
        </div>
      </div>
      <div className="clair">
        <section className={`wrap px ${styles.content}`} aria-label="Sessions et inscription">
          <Sessions />
          <div className={`grid thirds ${styles.info}`}>
            <section className="card">
              <h2>Financement</h2>
              {funding.map(([name, detail]) => (
                <div className={styles.row} key={name}><span>{name}</span><span>{detail}</span></div>
              ))}
            </section>
            <form className="card" aria-labelledby="questions" aria-disabled="true">
              <h2 id="questions">Questionnaire d’entrée</h2>
              {questions.map(([label, value]) => (
                <label key={label}>{label}<select disabled><option>{value}</option></select></label>
              ))}
              <small>{inscription}</small>
            </form>
            <section className="card">
              <span className={badge.badge} data-tone="violet">Bientôt</span>
              <h2>Parcours en ligne</h2>
              <p>Vidéos, fiches, quiz et devoirs corrigés.</p>
              <a className="button ghost" href={instagram}>Être prévenue</a>
            </section>
          </div>
        </section>
      </div>
      <Suite titre="Une question sur les formations ?" label="Contactez-nous" href="/contact" />
    </>
  );
}
