"use client";

import { useState } from "react";
import { aCompleter, instagram } from "../../../lib/contenu";
import { formation, inscription, regions, sessions } from "../../../lib/formations";
import Filters from "../../Filters";
import styles from "./Sessions.module.css";

export default function Sessions() {
  const [region, select] = useState<typeof regions[number]>("Toutes");
  const visible = sessions.filter(([zone]) => region === "Toutes" || zone === region);

  return (
    <section className={styles.sessions} aria-labelledby="sessions">
      <h2 id="sessions">Les <em>sessions</em></h2>
      <Filters label="Lieu de formation" options={regions} selected={region} onSelect={select} />
      <div aria-live="polite">
        {visible.length === 0 ? <p>Aucune session annoncée pour cette destination.</p> : (
          <table aria-labelledby="sessions">
            <thead>
              <tr>
                {["Formation", "Lieu", "Niveau", "Date", "Places", "Prix", "Inscription"].map(label => (
                  <th scope="col" key={label}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(([, place, name, level, full]) => (
                <tr key={place}>
                  <th scope="row">{name}</th>
                  <td><span aria-hidden="true">Lieu</span>{place}</td>
                  <td><span aria-hidden="true">Niveau</span>{level}</td>
                  <td><span aria-hidden="true">Date</span>{formation.date}</td>
                  <td><span aria-hidden="true">Places</span>{full ? "Complet · liste d’attente" : aCompleter.places}</td>
                  <td><span aria-hidden="true">Prix</span>{formation.prix}</td>
                  <td>
                    <a className={full ? "button ghost" : "button"} href={instagram}
                      aria-label={`${full ? "Rejoindre la liste" : "S’inscrire"} · ${name}, ${place} sur Instagram`}>
                      {full ? "Rejoindre la liste" : "S’inscrire →"}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p>{formation.duree} · présentiel · kit en option {formation.kit}<br />{inscription}</p>
    </section>
  );
}
