import Image from "next/image";
import Link from "next/link";
import { categories, lienCategorie, type Categorie } from "../lib/prestations";

export function Titre({ etiquette, titre, accent }: { etiquette: string; titre: string; accent: string }) {
  return (
    <header className="wrap px titre">
      <p className="etiquette">{etiquette}</p>
      <h1>{titre} <em>{accent}</em></h1>
    </header>
  );
}

export function Suite({ titre, href = "/reserver", label = "Réserver" }: {
  titre: string; href?: string; label?: string;
}) {
  return (
    <section className="suite">
      <div className="wrap px">
        <h2>{titre}</h2>
        <Link className="button" href={href}>{label} →</Link>
      </div>
    </section>
  );
}

export function SavoirFaire({ sauf }: { sauf?: Categorie }) {
  return (
    <nav className="choix" aria-label="Savoir-faire">
      {categories.filter(item => item !== sauf).map(item => (
        <Link key={item.slug} href={lienCategorie(item)}>
          <div className="photo">
            <Image src={item.image} alt={item.alt} fill sizes="(min-width: 700px) 40vw, 100vw" />
          </div>
          {item.nom} <span aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}
