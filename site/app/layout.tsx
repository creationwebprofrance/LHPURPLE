import "./globals.css";
import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Italiana } from "next/font/google";
import Link from "next/link";
import { description, instagram } from "../lib/contenu";
import { CartProvider } from "./boutique/Cart";
import Header from "./Header";
import styles from "./layout.module.css";

const serif = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif",
});
const sans = Instrument_Sans({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans",
});
const brand = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-brand" });

export const metadata: Metadata = {
  title: { default: "LH-PURPLE · Jarry, Guadeloupe", template: "%s · LH-PURPLE" },
  description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={[serif.variable, sans.variable, brand.variable].join(" ")}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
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
      </body>
    </html>
  );
}
