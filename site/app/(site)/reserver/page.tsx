import { Suspense } from "react";
import Link from "next/link";
import { reservation } from "../../../lib/contenu";
import { acompte, categories, conditions, conseil, lienCategorie, preparation } from "../../../lib/prestations";
import { Titre } from "../../Parcours";
import Selection from "./Selection";

export const metadata = { title: "Réserver un rendez-vous à Jarry" };

export default function Reserver() {
  return (
    <>
      <Titre etiquette="Réservation · Jarry" titre="Votre" accent="rendez-vous" />
      <section className="wrap px etape">
        <h2><span>01</span> Choisir sa prestation</h2>
        <div className="prose">
          <Suspense fallback={null}><Selection /></Suspense>
          <nav className="liens" aria-label="Choisir un savoir-faire">
            {categories.map(item => <Link key={item.slug} href={lienCategorie(item)}>{item.nom} →</Link>)}
          </nav>
          <p>Un doute ? {conseil}</p>
        </div>
      </section>
      <section className="clair">
        <div className="wrap px etape">
          <h2><span>02</span> Se préparer</h2>
          <div className="prose">
            <p>{preparation}</p>
            <p><strong>Remplissage</strong> · {conditions} Réservable en ligne seulement si votre pose a été faite chez LH-PURPLE il y a moins de 3 semaines. Sinon, choisissez une pose complète.</p>
            <p>Un acompte est demandé pour bloquer le créneau, déduit du prix de la prestation. {acompte}</p>
            <Link className="texte-lien" href="/prestations#faq">Toutes les questions fréquentes →</Link>
          </div>
        </div>
      </section>
      <section className="wrap px etape">
        <h2><span>03</span> Choisir son créneau</h2>
        <div className="prose">
          <p>La réservation continue sur Book in Beautiful, dans un nouvel onglet. Sélectionnez votre prestation sur la plateforme.</p>
          <a className="button" href={reservation} target="_blank" rel="noopener noreferrer">Continuer sur Book in Beautiful ↗</a>
        </div>
      </section>
    </>
  );
}
