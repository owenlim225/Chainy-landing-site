"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useEffect } from "react";

type SectionVisit = {
  trigger: HTMLAnchorElement;
  section: HTMLElement;
  from: string;
  reached: boolean;
};

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const motionEnabled = () => motion.matches && !document.getElementById("top")?.hasAttribute("data-paused");
    let wheelTween: gsap.core.Tween | undefined;
    let sectionTween: gsap.core.Tween | undefined;
    let destination = window.scrollY;
    let historyFrame = 0;
    const visits = new Map<string, SectionVisit>();
    const historySession = performance.now() + performance.timeOrigin;
    let currentVisit: SectionVisit | undefined;

    function onSectionClick(event: MouseEvent) {
      if (!motionEnabled() || event.defaultPrevented || event.button !== 0 ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          !(event.target instanceof Element)) return;

      const link = event.target.closest('a.button[href^="#"]:not([download])');
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;

      const hash = link.hash;
      const section = document.getElementById(hash.slice(1));
      if (!hash || !section) return;

      event.preventDefault();
      stopScroll();
      window.cancelAnimationFrame(historyFrame);
      if (window.location.hash !== hash) {
        currentVisit = { trigger: link, section, from: window.location.href, reached: false };
        const chainySectionVisit = `${historySession}:${visits.size}`;
        visits.set(chainySectionVisit, currentVisit);
        window.history.pushState({ chainySectionVisit }, "", hash);
      }

      const visit = currentVisit;
      const offsetY = Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      sectionTween = gsap.to(window, {
        scrollTo: { y: section, offsetY, autoKill: true },
        duration: 0.7,
        ease: "power2.in",
        onComplete: () => {
          sectionTween = undefined;
          if (visit) visit.reached = true;
          section.focus({ preventScroll: true });
        },
        onInterrupt: () => { sectionTween = undefined; },
      });
    }

    function onFocusIn() {
      sectionTween?.kill();
    }

    function onHistoryChange(event: PopStateEvent) {
      stopScroll();
      window.cancelAnimationFrame(historyFrame);
      const leaving = currentVisit;
      const state: unknown = event.state;
      currentVisit = state && typeof state === "object" && "chainySectionVisit" in state &&
        typeof state.chainySectionVisit === "string" ? visits.get(state.chainySectionVisit) : undefined;
      const entering = currentVisit;

      // Let the browser restore the saved position before repairing an unfinished jump.
      historyFrame = window.requestAnimationFrame(() => {
        if (entering && !entering.reached) {
          entering.section.scrollIntoView();
          entering.section.focus({ preventScroll: true });
          entering.reached = true;
        } else if (leaving?.from === window.location.href &&
            leaving.section.contains(document.activeElement)) {
          leaving.trigger.focus({ preventScroll: true });
        } else if (entering && !entering.section.contains(document.activeElement)) {
          const top = entering.section.getBoundingClientRect().top;
          const offset = Number.parseFloat(getComputedStyle(entering.section).scrollMarginTop) || 0;
          if (Math.round(top) >= offset && top < window.innerHeight) {
            entering.section.focus({ preventScroll: true });
          }
        }
      });
    }

    function onWheel(event: WheelEvent) {
      if (!motionEnabled() || !event.cancelable || event.defaultPrevented ||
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
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("popstate", onHistoryChange);
    window.addEventListener("hashchange", stopScroll);
    window.addEventListener("wheel", onWheel, { passive: false });
    motion.addEventListener("change", stopScroll);
    return () => {
      document.removeEventListener("click", onSectionClick);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("popstate", onHistoryChange);
      window.removeEventListener("hashchange", stopScroll);
      window.removeEventListener("wheel", onWheel);
      motion.removeEventListener("change", stopScroll);
      window.cancelAnimationFrame(historyFrame);
      stopScroll();
    };
  }, []);

  return null;
}
