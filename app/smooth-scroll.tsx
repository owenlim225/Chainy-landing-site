"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let tween: gsap.core.Tween | undefined;
    let destination = window.scrollY;

    function onWheel(event: WheelEvent) {
      if (!motion.matches || !event.cancelable || event.defaultPrevented ||
          event.ctrlKey || event.metaKey || event.shiftKey) return;

      const mode = event.deltaMode;
      if (!event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      for (let element = event.target instanceof Element ? event.target : null;
           element && element !== document.body;
           element = element.parentElement) {
        if (element.matches("select, textarea, [contenteditable]") ||
            (element.scrollHeight > element.clientHeight &&
             /^(auto|scroll)$/.test(getComputedStyle(element).overflowY))) return;
      }

      const viewport = document.documentElement.clientHeight;
      const maxScroll = (document.scrollingElement?.scrollHeight ?? viewport) - viewport;
      const multiplier = mode === WheelEvent.DOM_DELTA_LINE ? 16 :
        mode === WheelEvent.DOM_DELTA_PAGE ? viewport : 1;
      const start = tween?.isActive() ? destination : window.scrollY;
      const next = gsap.utils.clamp(0, maxScroll, start + event.deltaY * multiplier);
      if (next === start) {
        if (tween?.isActive()) event.preventDefault();
        return;
      }

      event.preventDefault();
      destination = next;
      tween?.kill();
      tween = gsap.to(window, {
        scrollTo: { y: destination, autoKill: true },
        duration: 0.3,
        ease: "power2.out",
      });
    }

    function stopScroll() {
      tween?.kill();
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    motion.addEventListener("change", stopScroll);
    return () => {
      window.removeEventListener("wheel", onWheel);
      motion.removeEventListener("change", stopScroll);
      stopScroll();
    };
  }, []);

  return null;
}
