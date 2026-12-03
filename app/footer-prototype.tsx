"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./footer-prototype.css";

// Throwaway prototype: compare three footer compositions on the homepage.
const labels = ["A · Island dip", "B · Floating partners", "C · Green stage"];
export default function FooterPrototype() {
  const [variant, setVariant] = useState(-1);
  useEffect(() => {
    const sync = () => setVariant(["A", "B", "C"].indexOf(new URLSearchParams(location.search).get("variant") ?? ""));
    sync(); addEventListener("popstate", sync); return () => removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    if (variant < 0) return;
    const key = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable]:not([contenteditable=false])")) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const next = (variant + (event.key === "ArrowRight" ? 1 : 2)) % 3;
      const url = new URL(location.href); url.searchParams.set("variant", ["A", "B", "C"][next]); history.replaceState(null, "", url); setVariant(next);
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [variant]);
  if (variant < 0 || process.env.NODE_ENV === "production") return null;
  const go = (delta: number) => { const next = (variant + delta + 3) % 3; const url = new URL(location.href); url.searchParams.set("variant", ["A", "B", "C"][next]); history.replaceState(null, "", url); setVariant(next); };
  return <div className={`footer-prototype fp-${variant}`}>
    <div className="fp-content">
      <div className="fp-heading"><h2>Explore big ideas with Chainy</h2><p>Little quests. A world of discovery.</p><a className="button primary" href="#beta">Join the Android beta</a></div>
      <div className="fp-scene">

        <div className="fp-water" aria-hidden="true"><span /><span /><span /></div><span className="fp-cloud fp-cloud-left" aria-hidden="true" /><span className="fp-cloud fp-cloud-right" aria-hidden="true" /><span className="fp-spark fp-spark-left" aria-hidden="true">✦</span><span className="fp-spark fp-spark-right" aria-hidden="true">✦</span><Image className="fp-island" src="/chainy/footer-island-giggle.png" alt="Chainy and Cryptita sit cross-legged on a grassy island and smile" width={1800} height={900} />
        <Image className="fp-title" src="/chainy/logo.png" alt="Chainy" width={324} height={108} />
        <span className="fp-float-icon fp-icon-book" aria-hidden="true" /><span className="fp-float-icon fp-icon-bulb" aria-hidden="true" /><span className="fp-float-icon fp-icon-star" aria-hidden="true" /><span className="fp-float-icon fp-icon-gem" aria-hidden="true" />
      </div>
    </div>
    <div className="fp-switch" aria-label="Footer prototype switcher"><button onClick={() => go(-1)} aria-label="Previous variant">←</button><span>Prototype · {labels[variant]}</span><button onClick={() => go(1)} aria-label="Next variant">→</button></div>
  </div>;
}
