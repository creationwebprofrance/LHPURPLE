import type { Metadata } from "next";
import Catalogue from "./Catalogue";
import Panier from "./Panier";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Boutique pro" };

export default function Boutique() {
  return (
    <div className={`wrap grid split px ${styles.shop}`}>
      <Catalogue />
      <Panier />
    </div>
  );
}
