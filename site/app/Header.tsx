"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { useCart } from "./(site)/boutique/Cart";
import { adresse, instagram, navigation } from "../lib/contenu";
import { bindMenu } from "./menu";

export default function Header({ accueil = false }: { accueil?: boolean }) {
  const path = usePathname();
  const { count } = useCart();
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // L’accueil branche le même contrôleur avec Lenis et le rideau GSAP.
    if (accueil) return;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    return bindMenu(ref.current!.parentElement!, open => {
      html.style.overflow = open ? "hidden" : overflow;
    });
  }, [accueil, path]);

  return (
    <>
      <noscript><style>{".nav #burger { display:none }"}</style></noscript>
      <header ref={ref} className="nav" id="nav">
        <Link href="/" className="nav__logo" aria-label="LH Purple, accueil" aria-current={path === "/" ? "page" : undefined}>
          <img className="nav__logo-light" src="/media/logo.png" alt="LH Purple" />
          <img className="nav__logo-dark" src="/media/logo-dark.png" alt="" />
        </Link>
        <nav className="nav__links" aria-label="Navigation principale">
          {path === "/boutique" && <a className="nav__cart" href="#panier" aria-live="polite">Panier ({count})</a>}
          {navigation.map(([href, label]) => (
            <Link key={href} href={href} className={href === "/reserver" ? "nav__cta" : undefined}
              aria-current={path === href ? "page" : undefined}>{label}</Link>
          ))}
          <noscript><a className="nav__cart" href="#footer">Menu</a></noscript>
          <button className="nav__burger" id="burger" aria-controls="menu" type="button"
            aria-label="Ouvrir le menu" aria-expanded="false"><i /><i /></button>
        </nav>
        <i className="nav__thread" id="navThread" aria-hidden="true" />
      </header>
      <nav className="menu" id="menu" aria-label="Menu mobile" inert data-lenis-prevent="" aria-hidden="true">
        <ol>
          {navigation.map(([href, label], index) => (
            <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined}>
              <span>0{index + 1}</span>{label}
            </Link></li>
          ))}
        </ol>
        <p className="menu__foot"><span>{adresse[1]}</span><a href={instagram}>Instagram ↗</a></p>
      </nav>
    </>
  );
}
