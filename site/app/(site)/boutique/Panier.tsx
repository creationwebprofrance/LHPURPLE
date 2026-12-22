"use client";

import Link from "next/link";
import { modes, prix, produits, total } from "../../../lib/boutique";
import { useCart } from "./Cart";
import styles from "./Panier.module.css";

export default function Panier() {
  const { count, items, mode, change, choose } = useCart();

  return (
    <aside id="panier" className={`card ${styles.cart}`} aria-labelledby="titre-panier" tabIndex={-1}>
      <div className={styles.row}>
        <h2 id="titre-panier">Panier</h2>
        <span aria-live="polite">{count} article{count > 1 ? "s" : ""}</span>
      </div>
      {produits.map(({ id, nom }) => {
        const quantity = items[id];
        if (!quantity) return null;
        return (
          <div className={styles.item} key={id}>
            <div className={styles.row}><span>{nom} × {quantity}</span><span>{prix}</span></div>
            <div className={styles.actions}>
              <button type="button" aria-label={`Diminuer la quantité de ${nom}`} onClick={() => change(id, -1)}>−</button>
              <button type="button" aria-label={`Augmenter la quantité de ${nom}`} onClick={() => change(id, 1)}>+</button>
              <button type="button" aria-label={`Retirer ${nom}`} onClick={() => change(id, -quantity)}>Retirer</button>
            </div>
          </div>
        );
      })}
      <div className={styles.modes} role="group" aria-label="Retrait ou livraison">
        {modes.map(([name, fee]) => (
          <label key={name}>
            <input type="radio" name="retrait" value={name} checked={mode === name} onChange={() => choose(name)} />
            <span>{name}</span><span>{fee}</span>
          </label>
        ))}
      </div>
      <div className={styles.promo}>
        <input aria-label="Code promo" placeholder="Code promo" disabled />
        <button type="button" className="button ghost" disabled>Appliquer</button>
      </div>
      <div className={styles.total}><span>Total TTC</span><span>{total}</span></div>
      <button className={`button ${styles.order}`} type="button" disabled>Commander →</button>
      <p>Commande en ligne bientôt disponible — <Link href="/#contact">contactez-nous</Link></p>
      <p>Retours et remboursements : voir <Link href="/cgv">CGV</Link>. Certains produits voyagent selon leur fiche de sécurité.</p>
    </aside>
  );
}
