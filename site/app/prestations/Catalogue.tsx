"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { aCompleter } from "../../lib/contenu";
import { conseil, prestations } from "../../lib/prestations";
import Filters from "../Filters";
import styles from "./Catalogue.module.css";

const categories = ["Lashes", "Brows", "Semi-permanent", "Détatouage", "Conseil"] as const;
type Category = typeof categories[number];

export default function Catalogue({ faq, children }: { faq: ReactNode; children: ReactNode }) {
  const [category, select] = useState<Category>("Lashes");

  return (
    <>
      <section className={`px ${styles.intro}`}>
        <h1>Prestations<br />&amp; tarifs</h1>
        <p>Prix TTC. Acompte demandé à la réservation. Un doute ? {conseil}</p>
        <Filters label="Catégories de prestations" options={categories} selected={category} onSelect={select} />
      </section>
      <div className="grid split px">
        <div>
          <div className={styles.list} aria-live="polite">
            {category === "Détatouage" ? (
              <p>{aCompleter.detatouage}</p>
            ) : category === "Conseil" ? (
              <Link href="/reserver">{conseil}</Link>
            ) : (
              prestations[category].map(([name, duration, price]) => (
                <Link href="/reserver" key={name}>
                  <span>{name}</span><span>{duration}</span><span>{price}</span>
                </Link>
              ))
            )}
          </div>
          {faq}
        </div>
        {children}
      </div>
    </>
  );
}
