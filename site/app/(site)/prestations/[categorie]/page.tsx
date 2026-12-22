import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, conditions, preparation, prestations } from "../../../../lib/prestations";
import { SavoirFaire, Suite } from "../../../Parcours";
import Faq from "../Faq";
import Tarifs from "../Tarifs";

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
      <div className="wrap px">
        <nav className="fil" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / <Link href="/prestations">Prestations</Link> /
          <span aria-current="page">{nom}</span>
        </nav>
        <div className="duo">
          <h1>Prestations <em>{nom}</em></h1>
          <div className="photo"><Image src={image} alt={alt} fill loading="eager" sizes="(min-width: 700px) 50vw, 100vw" /></div>
        </div>
      </div>
      <section className="clair">
        <div className="wrap px duo">
          <div>
            <p className="etiquette">Tarifs TTC · {nom}</p>
            <Tarifs categorie={nom} />
          </div>
          <div className="prose">
            <h2>Avant le rendez-vous</h2>
            <p>{preparation}</p>
            {nom === "Cils" && <p>Remplissage · {conditions}</p>}
            {nom === "Semi-permanent" && (
              <p>Consentement · Information préalable<br />Nature de l’acte, risques et précautions</p>
            )}
            <Faq categorie={nom} />
          </div>
        </div>
      </section>
      <section className="wrap px espace">
        <h2>Les autres savoir-faire</h2>
        <SavoirFaire sauf={item} />
      </section>
      <Suite titre="Choisir un créneau" />
    </>
  );
}
