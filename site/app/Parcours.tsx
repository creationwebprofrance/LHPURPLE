import Link from "next/link";
import type { ReactNode } from "react";

export function Suite({ titre, href = "/reserver", label = "Réserver" }: {
  titre: ReactNode; href?: string; label?: string;
}) {
  return (
    <section className="suite">
      <div className="wrap px">
        <h2>{titre}</h2>
        <Link className="button" href={href}>{label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
