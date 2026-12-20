"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const page = document.getElementById("top");
    page?.toggleAttribute("data-paused", paused);
    // The book illustration has an SVG clock independent of CSS playback.
    const book = page?.querySelector<SVGSVGElement>(".landing-practice-art svg");
    if (paused) book?.pauseAnimations();
    else book?.unpauseAnimations();
  }, [paused]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " menu-open" : ""}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Image src="/chainy/logo.png" alt="Chainy" width={162} height={54} loading="eager" />
        </a>
        <button className="motion-toggle" type="button" aria-label={paused ? "Resume animations" : "Pause animations"}
          title={paused ? "Resume animations" : "Pause animations"} onClick={() => setPaused(!paused)}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
            <path d={paused ? "M5 2 18 10 5 18Z" : "M4 3H8V17H4ZM12 3H16V17H12Z"} />
          </svg>
        </button>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="main-navigation" className={open ? "is-open" : ""} aria-label="Main navigation" onClick={() => setOpen(false)}>
          <a href="#story">The books</a>
          <a href="#worlds">Game worlds</a>
          <a href="#host">Host a playtest</a>
          <a href="#validators">Expert review</a>
          <a className="header-action" href="#beta">Android beta</a>
        </nav>
      </div>
    </header>
  );
}
