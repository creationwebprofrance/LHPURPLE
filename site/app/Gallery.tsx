"use client";

import Image from "next/image";
import { useState } from "react";
import Filters from "./Filters";
import styles from "./Gallery.module.css";

const categories = ["Tout", "Cils", "Sourcils", "Semi-permanent", "Formations"] as const;
type Category = typeof categories[number];

const photos: { file: string; alt: string; tags: Category[] }[] = [
  { file: "ig-wispy-chadia", alt: "Wispy + bottom lashes par Chadia", tags: ["Cils"] },
  { file: "ig-cover", alt: "Microshading cover, avant", tags: ["Semi-permanent", "Sourcils"] },
  { file: "ig-browlift-cils", alt: "Browlift et cils", tags: ["Sourcils", "Cils"] },
  { file: "gen-wispy", alt: "Wispy, lumière studio", tags: ["Cils"] },
];

export default function Gallery() {
  const [category, select] = useState<Category>("Tout");
  const visible = photos.filter(photo => category === "Tout" || photo.tags.includes(category));

  return (
    <section className="px">
      <h2>Réalisations</h2>
      <Filters label="Filtrer les réalisations" options={categories} selected={category} onSelect={select} />
      <div className={styles.gallery} aria-live="polite">
        {visible.map(({ file, alt }) => (
          <div className="photo" key={file}>
            <Image src={`/images/${file}.jpg`} alt={alt} fill
              sizes="(min-width: 1200px) 263px, (min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw" />
          </div>
        ))}
        {!visible.length && <p>Aucune réalisation dans cette catégorie.</p>}
      </div>
    </section>
  );
}
