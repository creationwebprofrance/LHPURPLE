"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adresse, horaires, instagram, legal, navigation } from "../lib/contenu";

export default function Footer() {
  const path = usePathname();
  const link = ([href, label]: readonly [string, string]) => (
    <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
  );
  return (
    <footer className="footer" id="footer">
      <div className="footer__mark"><i /><img src="/media/logo.png" alt="LH Purple" /><i /></div>
      <div className="footer__cols">
        <div><h4>Le studio</h4>{adresse.map(line => <span key={line}>{line}</span>)}
          <a href={instagram}>Instagram ↗</a>
        </div>
        <div><h4>Horaires</h4>{horaires.map(line => <span key={line}>{line}</span>)}</div>
        <nav aria-label="Découvrir"><h4>Découvrir</h4>{navigation.slice(0, 4).map(link)}</nav>
        <nav aria-label="Rendez-vous"><h4>Rendez-vous</h4>{navigation.slice(4).map(link)}
          <Link href="/prestations#faq">FAQ</Link>
        </nav>
      </div>
      <div className="footer__legal">
        <a href="https://creationweb.online/" target="_blank" rel="noopener">Agence Création Web</a>
        <nav aria-label="Informations légales">{legal.map(link)}</nav>
        <a href="#top">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
