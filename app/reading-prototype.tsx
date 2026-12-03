"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Throwaway prototype: compare three floating symbol arrangements.
const labels = ["A · Around the readers", "B · Rising ideas", "C · Along the sides"];
export default function ReadingPrototype() {
  const [variant, setVariant] = useState(0);
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    void import("./reading-preview.css");
    const sync = () => setVariant(Math.max(0, ["A", "B", "C"].indexOf(new URLSearchParams(location.search).get("reading") ?? "A")));
    sync();
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const key = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable]:not([contenteditable=false])")) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      setVariant(current => {
        const next = (current + (event.key === "ArrowRight" ? 1 : 2)) % 3;
        const url = new URL(location.href);
        url.searchParams.set("reading", ["A", "B", "C"][next]);
        history.replaceState(null, "", url);
        return next;
      });
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  const change = (delta: number) => {
    const next = (variant + delta + 3) % 3;
    const url = new URL(location.href);
    url.searchParams.set("reading", ["A", "B", "C"][next]);
    history.replaceState(null, "", url);
    setVariant(next);
  };
  return <>
    <div className={`reading-scene reading-variant-${variant}`}>
      <Image src="/chainy/reading-open-books.png" alt="Chainy and Cryptita reading books together" width={1536} height={1024} sizes="(max-width: 700px) 90vw, 720px" />
      <div aria-hidden="true" className="reading-symbols">
        <i className="reading-symbol bulb" /><i className="reading-symbol coin" /><i className="reading-symbol blocks" /><i className="reading-symbol book" />
      </div>
    </div>
    {process.env.NODE_ENV !== "production" && <div className="reading-switch" aria-label="Reading prototype switcher"><button onClick={() => change(-1)} aria-label="Previous reading variant">←</button><span>Reading prototype · {labels[variant]}</span><button onClick={() => change(1)} aria-label="Next reading variant">→</button></div>}
  </>;
}
