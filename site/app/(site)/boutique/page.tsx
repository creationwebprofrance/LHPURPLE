import type { Metadata } from "next";
import Image from "next/image";
import { Suite } from "../../Parcours";
import Catalogue from "./Catalogue";
import Panier from "./Panier";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Boutique pro" };

export default function Boutique() {
  return (
    <>
      <header className={`wrap px ${styles.opening}`}>
        <p className="etiquette">Le matériel</p>
        <h1>Boutique <em>pro</em></h1>
        <figure className={styles.tools} aria-label="Plateau de cils, goupillon et pince sur un ruban de satin">
          <Image className={styles.satin} src="/media/satin.webp" alt="" width={2400} height={767}
            sizes="(max-width: 679px) 140vw, (min-width: 1440px) 1348px, 94vw" loading="eager" preload />
          <Image className={styles.palette} src="/media/palette.webp" alt="" width={1000} height={890}
            sizes="(max-width: 679px) 40vw, (min-width: 1440px) 392px, 27vw" loading="eager" />
          <Image className={styles.brush} src="/media/goupillon.webp" alt="" width={658} height={1668}
            sizes="(max-width: 679px) 14vw, (min-width: 1440px) 128px, 9vw" loading="eager" />
          <Image className={styles.tweezers} src="/media/pince.webp" alt="" width={1000} height={1001}
            sizes="(max-width: 679px) 38vw, (min-width: 1440px) 404px, 28vw" loading="eager" />
        </figure>
      </header>
      <div className="clair">
        <div className={`wrap px ${styles.shop}`}>
          <Catalogue />
          <Panier />
        </div>
      </div>
      <Suite titre={<>Une question sur <em>les produits ?</em></>} label="Contactez-nous" href="/contact" />
    </>
  );
}
