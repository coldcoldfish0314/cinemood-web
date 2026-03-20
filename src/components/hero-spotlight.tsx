"use client";

import { useEffect, useState } from "react";

type HeroSpotlightProps = {
  headline: string;
  subhead: string;
  kicker: string;
  note: string;
};

export function HeroSpotlight({
  headline,
  subhead,
  kicker,
  note
}: HeroSpotlightProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReady(true);

    if (prefersReducedMotion) {
      document.documentElement.style.setProperty("--hero-float", "0px");
      return;
    }

    const handleMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 24;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      document.documentElement.style.setProperty("--pointer-x", `${x}px`);
      document.documentElement.style.setProperty("--pointer-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section className={`hero ${ready ? "is-ready" : ""}`}>
      <div className="hero-wash hero-wash-a" />
      <div className="hero-wash hero-wash-b" />
      <div className="hero-copy">
        <span className="eyebrow">{kicker}</span>
        <h1>{headline}</h1>
        <p>{subhead}</p>
      </div>
      <aside className="hero-margin-note">
        <span className="hero-note-label">super 8 / folio i</span>
        <p>{note}</p>
      </aside>
      <div className="hero-image-field">
        <div className="hero-image hero-image-primary" />
        <div className="hero-image hero-image-secondary" />
      </div>
    </section>
  );
}
