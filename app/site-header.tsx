"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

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
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="main-navigation" className={open ? "is-open" : ""} aria-label="Main navigation" onClick={() => setOpen(false)}>
          <a href="#story">Story</a><a href="#worlds">Worlds</a><a href="#host">Host</a><a href="#thanks">Thank you</a>
          <a className="header-action" href="#validators">Expert validators</a><a className="header-action" href="#beta">Beta testers</a>
        </nav>
      </div>
    </header>
  );
}
