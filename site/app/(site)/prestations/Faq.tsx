"use client";

import { useState } from "react";
import { aCompleter } from "../../../lib/contenu";
import styles from "./Faq.module.css";

const questions = [
  ["Pourquoi un acompte ?", "Il réserve votre créneau. Il est non remboursable en cas d’annulation ou de modification moins de 24 h avant le rendez-vous."],
  ["Jusqu’à quand puis-je annuler ou déplacer ?", aCompleter.faq],
  ["Remplissez-vous une pose faite ailleurs ?", aCompleter.faq],
  ["Comment préparer mon rendez-vous ?", aCompleter.faq],
  ["Formations : kits et financement", aCompleter.faq],
  ["Retrait à Jarry ou livraison ?", aCompleter.faq],
];

function normalize(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("’", "'");
}

export default function Faq() {
  const [query, setQuery] = useState("");
  const term = normalize(query).replace("remplissage", "rempliss");
  const results = questions.filter(([question, answer]) =>
    normalize(question + (answer === aCompleter.faq ? "" : " " + answer)).includes(term)
  );

  return (
    <section id="faq" className={styles.faq}>
      <h2>Questions fréquentes</h2>
      <label htmlFor="search">Rechercher dans la FAQ</label>
      <input id="search" type="search" placeholder="acompte, remplissage, livraison…"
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
