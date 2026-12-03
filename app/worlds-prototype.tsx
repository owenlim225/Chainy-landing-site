"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Throwaway: compare three ways to present the supplied minigame art on the homepage.
const worlds = [
  { name: "Web3", status: "Playable beta", copy: "Explore wallets, digital assets, and how to spot suspicious messages.", objective: "Sort the assets", image: "web3" },
  { name: "Blockchain", status: "Preview", copy: "Discover how blocks connect and how networks check shared records.", objective: "Connect the records", image: "blockchain" },
  { name: "AI", status: "Preview", copy: "See how AI learns from examples and practice checking what it gets wrong.", objective: "Label the examples", image: "ai" },
];
const labels = ["A · Alternating rows", "B · Framed rows", "C · Centered rows"];
export default function WorldsPrototype() {
  const [variant, setVariant] = useState(0);
  useEffect(() => {
    if (process.env.NODE_ENV === "development") void import("./worlds-preview.css");
    const sync = () => setVariant(Math.max(0, ["A", "B", "C"].indexOf(new URLSearchParams(location.search).get("worlds") ?? "A")));
    sync(); addEventListener("popstate", sync); return () => removeEventListener("popstate", sync);
  }, []);
  const change = (delta: number) => setVariant(current => {
    const next = (current + delta + 3) % 3;
    const url = new URL(location.href); url.searchParams.set("worlds", ["A", "B", "C"][next]); history.replaceState(null, "", url); return next;
  });
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable]:not([contenteditable=false])")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") change(event.key === "ArrowRight" ? 1 : -1);
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, []);
  return <section className="world-section" id="worlds" tabIndex={-1} aria-labelledby="worlds-title"><div className="container">
    <h2 id="worlds-title">Explore the worlds</h2>
    <div className={`worlds-prototype worlds-prototype-${variant}`}>
      {worlds.map((world, i) => <article className="worlds-prototype-item" key={world.name}>
        <div className="worlds-prototype-copy"><p className="world-status">{world.status}</p><h3>{world.name}</h3><p>{world.copy}</p>{i === 0 && <a className="button primary" href="#beta">Play the Web3 beta</a>}</div>
        <div className="world-phone" role="img" aria-label={`${world.name} minigame preview: ${world.objective}`}><div className="world-phone-screen"><div className="world-hud" aria-hidden="true"><div className="world-hud-objective"><small>Practice room</small><strong>{world.objective}</strong></div><div className="world-hud-progress">0 / 3</div><div className="world-hud-icons"><span>✦</span><span>▦</span><span>↗</span></div><span className="world-hud-timer">2:30</span></div><Image src={`/chainy/world-ref-${world.image}.png`} alt="" width={1536} height={1024} sizes="(max-width: 700px) 90vw, 510px" /></div></div>
      </article>)}
    </div>
    <div className="worlds-prototype-switch" aria-label="Worlds prototype switcher"><button onClick={() => change(-1)} aria-label="Previous worlds variant">←</button><span>Worlds prototype · {labels[variant]}</span><button onClick={() => change(1)} aria-label="Next worlds variant">→</button></div>
  </div></section>;
}
