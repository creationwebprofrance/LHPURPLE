"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, prix, produits } from "../../../lib/boutique";
import Filters from "../../Filters";
import badge from "../../Badge.module.css";
import { useCart } from "./Cart";
import styles from "./Catalogue.module.css";

export default function Catalogue() {
  const [category, select] = useState<typeof categories[number]>("Tout");
  const { change } = useCart();
  const visible = produits.filter(item => category === "Tout" || item.categorie === category);

  return (
    <section className={styles.catalogue}>
      <h1>Boutique pro</h1>
      <p>Les produits utilisés à l’institut et en formation.</p>
      <Filters label="Catégories de produits" options={categories} selected={category} onSelect={select} />
      <div className={styles.products} aria-live="polite">
        {visible.map(({ id, nom, position, stock }) => (
          <button key={id} type="button" disabled={stock === "Épuisé"} onClick={() => change(id, 1)}
            aria-label={`${stock === "Épuisé" ? nom : `Ajouter ${nom} au panier`} · ${prix} · ${stock}`}>
            <span className={`photo ${styles.photo}`}>
              <Image src="/images/gen-produits.jpg" alt={nom} fill unoptimized style={{ objectPosition: position }} />
              {stock !== "Épuisé" && <span aria-hidden="true">+</span>}
            </span>
            <strong>{nom}</strong>
            <span className={styles.price}>
              <span>{prix}</span>
              <span className={badge.badge} data-tone={stock === "Épuisé" ? "red" : stock === "En stock" ? "green" : "amber"}>
                {stock}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
