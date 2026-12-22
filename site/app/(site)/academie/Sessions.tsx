"use client";

import { useState } from "react";
import { aCompleter, instagram } from "../../../lib/contenu";
import { formation, inscription, regions, sessions } from "../../../lib/formations";
import Filters from "../../Filters";
import badge from "../../Badge.module.css";
import styles from "./Sessions.module.css";

export default function Sessions() {
  const [region, select] = useState<typeof regions[number]>("Toutes");
  const visible = sessions.filter(([zone]) => region === "Toutes" || zone === region);

  return (
    <>
      <Filters label="Lieu de formation" options={regions} selected={region} onSelect={select} />
      <div className="grid thirds" aria-live="polite">
        {visible.length === 0 && <p>Aucune session annoncée pour cette destination.</p>}
        {visible.map(([, place, name, level, full]) => (
          <article key={place} className={`card ${styles.session}`}>
            <div className={styles.meta}><span>{formation.date} · {place}</span><span>{level}</span></div>
            <h2>{name}</h2>
            <p>{formation.duree} · présentiel · kit en option {formation.kit}</p>
            <div className={styles.price}>
              <strong>{formation.prix}</strong>
              <span className={badge.badge} data-tone={full ? "amber" : "green"}>
                {full ? "Complet · liste d’attente" : aCompleter.places}
              </span>
            </div>
            <a className={full ? "button ghost" : "button"} href={instagram}
              aria-label={`${full ? "Rejoindre la liste" : "S’inscrire"} · ${name}, ${place} sur Instagram`}>
              {full ? "Rejoindre la liste" : "S’inscrire →"}
            </a>
            <small>{inscription}</small>
          </article>
        ))}
      </div>
    </>
  );
}
