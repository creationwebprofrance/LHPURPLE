import { Suspense } from "react";
import Link from "next/link";
import { reservation } from "../../../lib/contenu";
import { acompte, categories, conditions, conseil, lienCategorie, preparation } from "../../../lib/prestations";
import Image from "next/image";
import styles from "./page.module.css";
import Selection from "./Selection";

export const metadata = { title: "Réserver un rendez-vous à Jarry" };

export default function Reserver() {
  return (
    <div className={`wrap px ${styles.journey}`}>
      <header>
        <p className="etiquette">Réservation · Jarry</p>
        <h1>Votre <em>rendez-vous</em></h1>
      </header>
      <ol className={styles.steps}>
        <li>
          <h2>Choisir sa prestation</h2>
          <div className={styles.content}>
            <Suspense fallback={null}><Selection /></Suspense>
            <nav aria-label="Choisir un savoir-faire">
              {categories.map(item => (
                <Link key={item.slug} href={lienCategorie(item)}>
                  <span className="photo">
                    <Image src={item.image} alt="" fill sizes="(max-width: 679px) 72px, 112px" loading="eager" />
                  </span>
                  {item.nom}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
            <p>Un doute ? {conseil}</p>
          </div>
        </li>
        <li>
          <h2>Se préparer</h2>
          <div className={`prose ${styles.content}`}>
            <p>{preparation}</p>
            <p><strong>Remplissage</strong> · {conditions} Réservable en ligne seulement si votre pose a été faite chez LH-PURPLE il y a moins de 3 semaines. Sinon, choisissez une pose complète.</p>
            <p>Un acompte est demandé pour bloquer le créneau, déduit du prix de la prestation. {acompte}</p>
            <Link className="texte-lien" href="/prestations#faq">Toutes les questions fréquentes →</Link>
          </div>
        </li>
        <li>
          <h2>Choisir son créneau</h2>
          <p className={styles.content} id="plateforme">La réservation continue sur Book in Beautiful, dans un nouvel onglet. Sélectionnez votre prestation sur la plateforme.</p>
        </li>
      </ol>
      <div className={styles.action}>
        <a className="button" href={reservation} target="_blank" rel="noopener noreferrer" aria-describedby="plateforme">
          Continuer sur Book in Beautiful <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
