import { Suite, Titre } from "../../Parcours";
import type { Metadata } from "next";
import Catalogue from "./Catalogue";
import Panier from "./Panier";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Boutique pro" };

export default function Boutique() {
  return (
    <>
      <Titre etiquette="Le matériel" titre="Boutique" accent="pro" />
      <div className="clair">
        <div className={`wrap grid split px ${styles.shop}`}>
          <Catalogue />
          <Panier />
        </div>
      </div>
      <Suite titre="Une question sur les produits ?" label="Contactez-nous" href="/contact" />
    </>
  );
}
