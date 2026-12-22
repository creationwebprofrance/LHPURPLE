import SiteFrame from "./SiteFrame";
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <SiteFrame>
      <div className={`wrap px ${styles.message}`}>
        <h1>404 · Page introuvable</h1>
        <p>Cette page arrive bientôt.</p>
        <div>
          <Link className="button" href="/">Retour à l’accueil</Link>
          <Link className="button ghost" href="/prestations">Voir les prestations</Link>
        </div>
      </div>
    </SiteFrame>
  );
}
