"use client";

/* eslint-disable @next/next/no-img-element -- prototype uses a preview image. */

import { useEffect, useState } from "react";

// Prototype: compare three vector-style hero layouts on the existing page.
const labels = ["A: Vector panorama", "B: Vector split", "C: Vector immersive"];
export default function HeroPrototype() {
  const [variant, setVariant] = useState(-1);
  useEffect(() => {
    const sync = () => { const key = new URLSearchParams(window.location.search).get("variant"); setVariant(["A", "B", "C"].indexOf(key ?? "")); };
    sync(); window.addEventListener("popstate", sync); return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    if (variant < 0) return;
    const cycle = (direction: number) => { const next = (variant + direction + 3) % 3; const url = new URL(window.location.href); url.searchParams.set("variant", ["A", "B", "C"][next]); window.history.replaceState(null, "", url); setVariant(next); };
    const onKey = (event: KeyboardEvent) => { if ((event.target as HTMLElement).matches("input, textarea, [contenteditable=true]")) return; if (event.key === "ArrowLeft") cycle(-1); if (event.key === "ArrowRight") cycle(1); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [variant]);
  if (variant < 0 || process.env.NODE_ENV === "production") return null;
  const go = (direction: number) => { const next = (variant + direction + 3) % 3; const url = new URL(window.location.href); url.searchParams.set("variant", ["A", "B", "C"][next]); window.history.replaceState(null, "", url); setVariant(next); };
  return <><style>{`body:has(.prototype-active) .hero {display:none}.prototype-hero{text-align:center}.prototype-hero .intro,.prototype-hero .hero-host{margin-inline:auto}.prototype-hero .button{margin-top:26px}.prototype-hero .hero-copy{position:relative;z-index:1}.prototype-scene{width:100%;display:block;mask-image:linear-gradient(to bottom,#000 78%,transparent 100%)}.prototype-split{display:grid;grid-template-columns: 1fr 1.25fr;align-items:center;text-align:left}.prototype-split .hero-copy{padding:50px}.prototype-split .intro,.prototype-split .hero-host{margin-left:0}.prototype-immersive{position:relative;background:#dff5ff;overflow:hidden}.prototype-immersive .hero-copy{padding:60px 18px 0}.prototype-immersive .prototype-scene{margin-top:-30px}.prototype-bar{position:fixed;z-index:100;bottom:18px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:18px;background:#202a42;color:white;padding:8px 14px;border-radius:30px;box-shadow:0 4px 20px #0004;white-space:nowrap}.prototype-bar button{border:0;border-radius:50%;width:36px;height:36px;font-size:20px;cursor:pointer}.prototype-bar span{min-width:155px;text-align:center}@media(max-width:700px){.prototype-split{display:block;text-align:center}.prototype-split .hero-copy{padding:40px 18px 0}.prototype-split .intro,.prototype-split .hero-host{margin-inline:auto}.prototype-scene{min-height:230px;object-fit:cover}}`}</style><section className={`prototype-active prototype-hero ${variant === 1 ? "prototype-split" : variant === 2 ? "prototype-immersive" : ""}`} aria-label="Vector-style hero prototype"><div className="hero-copy"><h1>Big tech.<br/><em>Little quests.</em></h1><p className="intro">Try the Web3 world in Chainy, an offline Android adventure for learners ages 12–17.</p><a className="button primary" href="#beta">Join the Android beta ↓</a><a className="text-link hero-host" href="#host">For schools and community groups</a></div><img className="prototype-scene" src="/chainy/hero-vector-prototype.png" alt="Chainy and Cryptita look across an ocean of islands" /></section><div className="prototype-bar" aria-label="Prototype variant switcher"><button onClick={() => go(-1)} aria-label="Previous variant">←</button><span>Prototype · {labels[variant]}</span><button onClick={() => go(1)} aria-label="Next variant">→</button></div></>;
}


