import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, conditions, lienCategorie, preparation, prestations } from "../../../../lib/prestations";
import { Suite } from "../../../Parcours";
import Faq from "../Faq";
import Tarifs from "../Tarifs";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ categorie: slug }));
}

type Props = { params: Promise<{ categorie: string }> };

async function fiche({ params }: Props) {
  const { categorie } = await params;
  return categories.find(item => item.slug === categorie) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { nom } = await fiche(props);
  return {
    title: nom + " à Jarry · Prestations et tarifs",
    description: nom + " à Jarry, Guadeloupe. " + prestations[nom].map(([titre]) => titre).join(", ") + ".",
  };
}

export default async function CategoriePage(props: Props) {
  const item = await fiche(props);
  const { nom, image, alt } = item;
  return (
    <>
      <header className={`photo ${styles.hero}`}>
        <Image src={image} alt={alt} fill loading="eager" preload sizes="100vw" />
        <div className={`wrap px ${styles.cover}`}>
          <nav aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link> / <Link href="/prestations">Prestations</Link> /
            <span aria-current="page">{nom}</span>
          </nav>
          <div className={styles.title}>
            <h1>{nom}</h1>
            <Link className="button" href="/reserver">Réserver <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </header>
      <div className="clair">
        <div className="wrap px">
          <div className={styles.menu}>
            <section>
              <h2>Tarifs <em>TTC</em></h2>
              <Tarifs categorie={nom} />
            </section>
            <aside className={`prose ${styles.advice}`}>
              <h2>Avant le <em>rendez-vous</em></h2>
              <p>{preparation}</p>
              {nom === "Cils" && <p>Remplissage · {conditions}</p>}
              {nom === "Semi-permanent" && (
                <p>Consentement · Information préalable<br />Nature de l’acte, risques et précautions</p>
              )}
            </aside>
          </div>
          <Faq categorie={nom} />
        </div>
      </div>
      <nav className={`wrap px ${styles.next}`} aria-labelledby="autres">
        <h2 id="autres">Les autres savoir-faire</h2>
        {categories.filter(other => other !== item).map(other => (
          <Link href={lienCategorie(other)} key={other.slug}>
            <span className="photo">
              <Image src={other.image} alt={other.alt} fill sizes="(max-width: 679px) 20vw, (min-width: 1440px) 272px, 19vw" />
            </span>
            {other.nom}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
      <Suite titre={<>Choisir <em>un créneau</em></>} />
    </>
  );
}
