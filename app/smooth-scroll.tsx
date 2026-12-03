"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let wheelTween: gsap.core.Tween | undefined;
    let sectionTween: gsap.core.Tween | undefined;
    let destination = window.scrollY;

    function onSectionClick(event: MouseEvent) {
      if (!motion.matches || event.defaultPrevented || event.button !== 0 ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          !(event.target instanceof Element)) return;

      const link = event.target.closest('a.button[href^="#"]:not([download])');
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;

      const hash = link.hash;
      const section = document.getElementById(hash.slice(1));
      if (!hash || !section) return;

      event.preventDefault();
      stopScroll();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);

      const offsetY = Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      sectionTween = gsap.to(window, {
        scrollTo: { y: section, offsetY, autoKill: true },
        duration: 0.7,
        ease: "power2.in",
        onComplete: () => section.focus({ preventScroll: true }),
      });
    }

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

      sectionTween?.kill();
      const viewport = document.documentElement.clientHeight;
      const maxScroll = (document.scrollingElement?.scrollHeight ?? viewport) - viewport;
      const multiplier = mode === WheelEvent.DOM_DELTA_LINE ? 16 :
        mode === WheelEvent.DOM_DELTA_PAGE ? viewport : 1;
      const start = wheelTween?.isActive() ? destination : window.scrollY;
      const next = gsap.utils.clamp(0, maxScroll, start + event.deltaY * multiplier);
      if (next === start) {
        if (wheelTween?.isActive()) event.preventDefault();
        return;
      }

      event.preventDefault();
      destination = next;
      wheelTween?.kill();
      wheelTween = gsap.to(window, {
        scrollTo: { y: destination, autoKill: true },
        duration: 0.3,
        ease: "power2.out",
      });
    }

    function stopScroll() {
      wheelTween?.kill();
      sectionTween?.kill();
    }

    document.addEventListener("click", onSectionClick);
    window.addEventListener("popstate", stopScroll);
    window.addEventListener("hashchange", stopScroll);
    window.addEventListener("wheel", onWheel, { passive: false });
    motion.addEventListener("change", stopScroll);
    return () => {
      document.removeEventListener("click", onSectionClick);
      window.removeEventListener("popstate", stopScroll);
      window.removeEventListener("hashchange", stopScroll);
      window.removeEventListener("wheel", onWheel);
      motion.removeEventListener("change", stopScroll);
      stopScroll();
    };
  }, []);

  return null;
}
