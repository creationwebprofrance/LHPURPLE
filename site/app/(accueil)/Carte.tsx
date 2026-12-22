"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prestations, remplissage } from "../../lib/prestations";

const categories = [
  ["Cils", prestations.Lashes],
  ["Sourcils", prestations.Brows],
  ["Semi-permanent", prestations["Semi-permanent"]],
] as const;

export default function Carte() {
  const [active, select] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = tabs.current!;
    const ink = bar.querySelector<HTMLElement>(".tabs__ink")!;
    const button = bar.querySelector<HTMLButtonElement>(".on")!;
    const align = () => {
      ink.style.transform = `translateX(${button.offsetLeft}px)`;
      ink.style.width = button.offsetWidth + "px";
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(bar);
    bar.querySelectorAll("button").forEach(el => observer.observe(el));

    // Chaque sélection annule immédiatement la transition précédente.
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = gsap.context(() => {
      if (motion.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
      gsap.from("li", {
        y: 34, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.05,
        scrollTrigger: { trigger: panel.current!, start: "top 85%", once: true },
      });
    }, panel);
    const stop = () => ctx.revert();
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
      stop();
    };
  }, [active]);

  return (
    <>
      <div className="tabs" ref={tabs} role="tablist" aria-label="La carte">
        {categories.map(([label, rows], i) => (
          <button key={label} type="button" role="tab" id={`tab-${i}`}
            aria-controls={`panel-${i}`} aria-selected={active === i}
            className={active === i ? "on" : ""} tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={event => {
              const n = categories.length;
              const keys: Record<string, number> = {
                ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1,
              };
              if (!Object.hasOwn(keys, event.key)) return;
              event.preventDefault();
              const next = keys[event.key];
              tabs.current!.querySelectorAll("button")[next].focus();
              select(next);
            }}>
            {label} <sup>{String(rows.length).padStart(2, "0")}</sup>
          </button>
        ))}
        <i className="tabs__ink" aria-hidden="true" />
      </div>
      <div className="panels">
        {categories.map(([label, rows], i) => (
          <div key={label} role="tabpanel" tabIndex={0} id={`panel-${i}`}
            ref={active === i ? panel : undefined} aria-labelledby={`tab-${i}`} hidden={active !== i}>
            <ul className="list">
              {rows.map(([name, duration, price], index) => (
                <li key={name}>
                  <span className="n">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{name === remplissage[0]
                    ? <>Remplissage<small>Cil à cil ou mixte, moins de 3 semaines</small></>
                    : name}</h3>
                  <span className="d">{duration.replace("–", " – ")}</span>
                  <b>{price}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
