"use client";

import { useState } from "react";
import { aCompleter } from "../../../lib/contenu";
import { categories, conseil } from "../../../lib/prestations";
import Filters from "../../Filters";
import Tarifs from "./Tarifs";
import styles from "./Catalogue.module.css";

const options = [...categories.map(item => item.nom), "Détatouage", "Conseil"] as const;

export default function Catalogue() {
  const [category, select] = useState<typeof options[number]>("Cils");

  return (
    <section id="tarifs" className={styles.intro}>
      <h2>Les tarifs</h2>
      <p>Prix TTC. Acompte demandé à la réservation. Un doute ? {conseil}</p>
      <Filters label="Catégories de prestations" options={options} selected={category} onSelect={select} />
      <div aria-live="polite">
        {category === "Détatouage" ? <p>{aCompleter.detatouage}</p>
          : <Tarifs categorie={category} />}
      </div>
    </section>
  );
}
