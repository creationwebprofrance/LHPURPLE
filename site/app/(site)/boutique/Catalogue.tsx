"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, prix, produits } from "../../../lib/boutique";
import Filters from "../../Filters";
import { useCart } from "./Cart";
import styles from "./Catalogue.module.css";

export default function Catalogue() {
  const [category, select] = useState<typeof categories[number]>("Tout");
  const { change } = useCart();
  const visible = produits.filter(item => category === "Tout" || item.categorie === category);

  return (
    <section className={styles.catalogue}>
      <div>
        <h2>Les <em>produits</em></h2>
        <p>Les produits utilisés à l’institut et en formation.</p>
      </div>
      <Filters label="Catégories de produits" options={categories} selected={category} onSelect={select} />
      <div className={styles.products} aria-live="polite">
        {visible.map(({ id, nom, position, stock }) => (
          <button key={id} type="button" disabled={stock === "Épuisé"} onClick={() => change(id, 1)}
            aria-label={`${stock === "Épuisé" ? nom : `Ajouter ${nom} au panier`} · ${prix} · ${stock}`}>
            <span className={`photo ${styles.photo}`}>
              <Image src="/images/gen-produits.jpg" alt="" fill unoptimized sizes="(min-width: 1440px) 416px, (min-width: 1000px) 29vw, 45vw" style={{ objectPosition: position }} />
            </span>
            <strong>{nom}</strong>
            <span className={styles.price}>
              {prix}
              {stock !== "Épuisé" && <span aria-hidden="true">+</span>}
            </span>
            <span className={styles.stock} data-stock={stock}>{stock}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
