"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const stores = [
  { name: "App Store", label: "Download on the", icon: "M17.05 12.54c.03 3.04 2.67 4.05 2.7 4.06-.02.07-.42 1.45-1.4 2.87-.84 1.23-1.71 2.45-3.08 2.48-1.34.03-1.77-.8-3.31-.8-1.54 0-2.02.77-3.29.83-1.32.05-2.33-1.33-3.18-2.55-1.74-2.51-3.07-7.1-1.29-10.2.88-1.53 2.45-2.49 4.15-2.51 1.29-.03 2.51.87 3.31.87.79 0 2.28-1.08 3.85-.92.66.03 2.5.27 3.69 2.01-.1.06-2.2 1.29-2.18 3.86ZM14.48 5.13c.7-.85 1.17-2.02 1.04-3.19-1.01.04-2.24.67-2.97 1.52-.65.75-1.22 1.94-1.07 3.09 1.13.09 2.29-.57 3-1.42Z" },
  { name: "Google Play", label: "Get it on", icon: "M3 2.5v19l9.5-9.5L3 2.5Zm1.4-.8L13.6 11l2.8-2.8-12-6.5Zm9.2 11.3-9.2 9.3 12-6.5-2.8-2.8Zm3.8-4.1L14.4 12l3 3 3.5-1.9c1.1-.6 1.1-1.6 0-2.2l-3.5-2Z" },
];

function StoreBadge({ store }: { store: (typeof stores)[number] }) {
  const feedback = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tween = gsap.to(feedback.current, {
      opacity: hovered ? 1 : 0,
      duration: reducedMotion.matches ? 0 : 0.22,
      ease: "power2.out",
    });
    return () => { tween.kill(); };
  }, [hovered]);

  return (
    <span
      className="thanks-store-badge"
      role="img"
      aria-label={`${store.name}: coming soon`}
      onPointerEnter={(event) => setHovered(event.pointerType !== "touch")}
      onPointerLeave={() => setHovered(false)}
    >
      <svg className="thanks-store-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d={store.icon} />
      </svg>
      <span className="thanks-store-label"><small>{store.label}</small><strong>{store.name}</strong></span>
      <span ref={feedback} aria-hidden="true" className="thanks-store-soon">Soon!</span>
    </span>
  );
}

export function StoreSoon() {
  return (
    <div className="thanks-store-buttons" role="group" aria-label="App availability">
      {stores.map((store) => (
        <StoreBadge key={store.name} store={store} />
      ))}
    </div>
  );
}
