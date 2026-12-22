import Link from "next/link";
import { instagram } from "../lib/contenu";
import Header from "./Header";
import styles from "./layout.module.css";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className="wrap px">
          <nav aria-label="Pied de page">
            <Link href="/prestations#faq">FAQ</Link>
            <Link href="/#contact">Contact</Link>
            <a href={instagram}>Instagram</a>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgv">CGV</Link>
            <Link href="/confidentialite">Confidentialité &amp; cookies</Link>
          </nav>
          <form aria-label="Inscription aux actualités" aria-disabled="true">
            <label htmlFor="newsletter">Actualités et sessions (facultatif)</label>
            <div>
              <input id="newsletter" type="email" placeholder="votre@email.com" disabled />
              <button type="button" disabled>OK</button>
            </div>
          </form>
        </div>
      </footer>
    </>
  );
}
