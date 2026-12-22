"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { aCompleter } from "../../../lib/contenu";
import { categories, conseil, lienReservation } from "../../../lib/prestations";
import Filters from "../../Filters";
import Tarifs from "./Tarifs";
import styles from "./Catalogue.module.css";

const options = [...categories.map(item => item.nom), "Détatouage", "Conseil"] as const;

export default function Catalogue({ faq, children }: { faq: ReactNode; children: ReactNode }) {
  const [category, select] = useState<typeof options[number]>("Cils");

  return (
    <div className="grid split px">
      <div>
        <section className={styles.intro}>
          <h2>Les tarifs</h2>
          <p>Prix TTC. Acompte demandé à la réservation. Un doute ? {conseil}</p>
          <Filters label="Catégories de prestations" options={options} selected={category} onSelect={select} />
          <div aria-live="polite">
            {category === "Détatouage" ? <p>{aCompleter.detatouage}</p>
              : category === "Conseil" ? <Link className="texte-lien" href={lienReservation("Conseil")}>{conseil}</Link>
              : <Tarifs categorie={category} />}
          </div>
        </section>
        {faq}
      </div>
      {children}
    </div>
  );
}
