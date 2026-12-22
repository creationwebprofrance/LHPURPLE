"use client";

import { useState } from "react";
import { aCompleter } from "../../../lib/contenu";
import { acompte, preparation, type Categorie } from "../../../lib/prestations";
import styles from "./Faq.module.css";

const communes = [
  ["Pourquoi un acompte ?", acompte],
  ["Jusqu’à quand puis-je annuler ou déplacer ?", "Pour déplacer ou annuler un rendez-vous, contactez le studio. En cas d’annulation ou de modification moins de 24 h avant le rendez-vous, l’acompte n’est pas remboursable."],
  ["Comment préparer mon rendez-vous ?", preparation],
];
const cils = [["Remplissez-vous une pose faite ailleurs ?", "Les poses réalisées ailleurs ne sont pas remplies."]];
const questions = [
  ...communes, ...cils,
  ["Formations : kits et financement", aCompleter.faq],
  ["Retrait à Jarry ou livraison ?", aCompleter.faq],
];

function normalize(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("’", "'");
}

export default function Faq({ categorie }: { categorie?: Categorie["nom"] }) {
  const [query, setQuery] = useState("");
  const term = normalize(query).replace("remplissage", "rempliss");
  const selection = !categorie ? questions : categorie === "Cils" ? [...communes, ...cils] : communes;
  const results = selection.filter(([question, answer]) =>
    normalize(question + (answer === aCompleter.faq ? "" : " " + answer)).includes(term)
  );

  return (
    <section id="faq" className={styles.faq}>
      <h2>Questions fréquentes</h2>
      <label htmlFor="search">Rechercher dans la FAQ</label>
      <input id="search" type="search" placeholder={categorie ? "acompte, rendez-vous…" : "acompte, remplissage, livraison…"}
        value={query} onChange={event => setQuery(event.target.value)} />
      <div>
        {results.map(([question, answer]) => (
          <details name="faq" key={question} open={question === questions[0][0]}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        {!results.length && <p role="status">Aucune question trouvée.</p>}
      </div>
    </section>
  );
}
