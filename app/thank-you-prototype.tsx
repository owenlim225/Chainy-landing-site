"use client";

import Image from "next/image";
import "./thank-you-prototype.css";
import { useEffect, useState, type ReactNode } from "react";

// Throwaway prototype: compare three thank-you layouts on the homepage.
const variants = ["thanks-a", "thanks-b", "thanks-c"];
const labels = ["A · Floating friends", "B · Animal parade", "C · Celebration stage"];

export function ThankYouPrototype({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState(-1);
  const [soon, setSoon] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setVariant(variants.indexOf(new URLSearchParams(location.search).get("variant") ?? ""));
    sync();
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    if (variant < 0) return;
    const key = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]:not([contenteditable=false])")) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const next = (variant + (event.key === "ArrowRight" ? 1 : 2)) % 3;
      const url = new URL(location.href);
      url.searchParams.set("variant", variants[next]);
      history.replaceState(null, "", url);
      setVariant(next);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [variant]);
  if (variant < 0 || process.env.NODE_ENV === "production") return children;
  const go = (delta: number) => {
    const next = (variant + delta + 3) % 3;
    const url = new URL(location.href);
    url.searchParams.set("variant", variants[next]);
    history.replaceState(null, "", url);
    setVariant(next);
  };
  return <>
    <section className={`thanks-prototype thanks-variant-${variant}`} aria-labelledby="thanks-prototype-title">
      <div className="thanks-prototype-copy">
        <h2 id="thanks-prototype-title">A thank-you from Chainy</h2>
        <p>Selected expert validators and beta testers may be invited to appear in Chainy as a custom animal avatar. It’s our way of thanking you for helping improve the game.</p>
        <p className="thanks-tagline">Big ideas, little adventures, together.</p>
        <div className="thanks-stores" aria-label="App availability">
          {["App Store", "Google Play"].map((store) => <button key={store} type="button" onClick={() => setSoon(store)} aria-label={`${store}: coming soon`}>
            <span className="store-normal"><small>{store === "App Store" ? "Download on the" : "Get it on"}</small><strong>{store}</strong></span>
            <span className={`store-soon ${soon === store ? "is-visible" : ""}`}>Soon!</span>
          </button>)}
        </div>
      </div>
      <div className="thanks-animals" aria-hidden="true">
        {["fox", "tarsier", "turtle", "penguin", "rabbit"].map((animal) => <Image key={animal} className={`thanks-animal ${animal}`} src="/chainy/thank-you-friends-prototype.png" alt="" width={1752} height={900} sizes="100vw" />)}
      </div>
    </section>
    <div className="thanks-prototype-switch" aria-label="Thank-you prototype switcher">
      <button onClick={() => go(-1)} aria-label="Previous thank-you variant">←</button>
      <span>Prototype · {labels[variant]}</span>
      <button onClick={() => go(1)} aria-label="Next thank-you variant">→</button>
    </div>
  </>;
}
