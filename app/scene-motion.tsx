"use client";

import { useEffect } from "react";
import "./motion.css";

export function SceneMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.2) continue;

        entry.target.setAttribute("data-motion-started", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });

    document.querySelectorAll("[data-motion-scene]").forEach(scene => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  return null;
}
