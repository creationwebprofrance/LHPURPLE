"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useCart } from "./(site)/boutique/Cart";
import { reservation } from "../lib/contenu";
import logo from "../public/logo/LH-PURPLE-logo-clair.png";
import styles from "./Header.module.css";

const links = [
  ["/prestations", "Prestations"],
  ["/academie", "Académie"],
  ["/boutique", "Boutique"],
  ["/espace", "Mon espace"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { count } = useCart();
  const back = path === "/prestations" || path === "/academie" || path === "/boutique";

  return (
    <header className={styles.header} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className={`wrap ${styles.bar}`}>
        {back ? (
          <>
            <Link href="/" aria-label="Retour à l’accueil">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </Link>
            {path === "/prestations" ? <span>Prestations &amp; tarifs</span> : (
              <Image src={logo} alt="LH Purple" height={46} width={56} />
            )}
          </>
        ) : (
          <>
            <button type="button" ref={toggle} aria-label="Menu" aria-expanded={open}
              aria-controls="navigation" onClick={() => setOpen(!open)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={open ? "M5 5l14 14M5 19L19 5" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
            <Link href="/" onClick={() => setOpen(false)}>
              <Image src={logo} alt="LH Purple – Accueil" height={46} width={56} />
            </Link>
          </>
        )}
        <nav id="navigation" aria-label="Navigation principale" data-open={open && !back}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        {path === "/boutique" ? (
          <a className={styles.book} href="#panier" aria-live="polite">Panier ({count})</a>
        ) : path === "/academie" ? (
          <Link className={styles.book} href="/espace">Espace élève</Link>
        ) : (
          <a className={styles.book} href={reservation} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Réserver</a>
        )}
      </div>
    </header>
  );
}
