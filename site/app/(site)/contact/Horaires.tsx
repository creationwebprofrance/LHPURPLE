"use client";

import { useEffect, useState } from "react";
import { horaires } from "../../../lib/contenu";
import styles from "./page.module.css";

const [semaine, samedi, dimanche] = horaires.map(ligne => ligne.split(" · ")[1]);
const jours = [
  ["Lundi", semaine], ["Mardi", semaine], ["Mercredi", semaine],
  ["Jeudi", semaine], ["Vendredi", semaine], ["Samedi", samedi], ["Dimanche", dimanche],
];

export default function Horaires() {
  const [jour, setJour] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "America/Guadeloupe" });
    const actualiser = () => setJour(format.format(new Date()));
    actualiser();
    const timer = window.setInterval(actualiser, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <table className={styles.hours} aria-label="Horaires du studio en Guadeloupe">
      <tbody>
        {jours.map(([nom, plage]) => {
          const aujourdHui = jour === nom.toLowerCase();
          return (
            <tr key={nom} aria-current={aujourdHui ? "date" : undefined}>
              <th scope="row">{nom}{aujourdHui && <small>Aujourd’hui</small>}</th>
              <td>{plage}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
