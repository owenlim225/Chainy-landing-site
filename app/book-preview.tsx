"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import "./book-preview.css";

const books = {
  cook: {
    title: "Code Like a Cook",
    cover: "/chainy/code-like-a-cook.webp",
    height: 851,
    url: "https://cryptitaplays.com/#learning",
    action: "View on Cryptita Plays",
  },
  web3: {
    title: "Web3 Young Learners Encyclopedia",
    cover: "/chainy/web3-young-learners-encyclopedia.webp",
    height: 852,
    url: "https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf",
    action: "Open the PDF",
  },
};

type Book = keyof typeof books;

export function BookPreview({ book, illustrated = false }: { book: Book; illustrated?: boolean }) {
  const { title, cover, height, url, action } = books[book];
  const trigger = useRef<HTMLAnchorElement>(null);
  const panel = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(undefined);
  const touch = useRef(false);
  const [open, setOpen] = useState(false);
  const id = `cover-${book}-${illustrated ? "art" : "title"}`;

  useLayoutEffect(() => {
    if (!open) return;
    const link = trigger.current;
    const preview = panel.current;
    if (!link || !preview || preview.hasAttribute("data-touch")) return;
    const position = () => {
      const box = link.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) {
        preview.hidePopover();
        return;
      }
      const width = preview.offsetWidth;
      const height = preview.offsetHeight;
      const gap = 12;
      // Prefer above the artwork to leave both illustrated books within reach.
      const left = box.left - width - gap;
      const right = box.right + gap;
      const fitsLeft = left >= gap;
      const fitsRight = right + width <= window.innerWidth - gap;
      let x = box.left + (box.width - width) / 2;
      let y = box.top + (box.height - height) / 2;
      if (illustrated && box.top >= height + 2 * gap) {
        y = box.top - height - gap;
      } else if (illustrated && window.innerHeight - box.bottom >= height + 2 * gap) {
        y = box.bottom + gap;
      } else if (fitsLeft || fitsRight) {
        x = fitsLeft && !(illustrated && fitsRight) ? left : right;
      } else {
        y = box.top > window.innerHeight - box.bottom ? box.top - height - gap : box.bottom + gap;
      }
      preview.style.left = `${Math.max(gap, Math.min(x, window.innerWidth - width - gap))}px`;
      preview.style.top = `${Math.max(gap, Math.min(y, window.innerHeight - height - gap))}px`;
    };
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
      window.clearTimeout(timer.current);
    };
  }, [open, illustrated]);

  function show(tapped = false) {
    window.clearTimeout(timer.current);
    const preview = panel.current;
    if (!preview?.showPopover || preview.matches(":popover-open")) return;
    preview.toggleAttribute("data-touch", tapped);
    preview.showPopover();
    setOpen(true);
  }

  return (
    <span className={illustrated ? `book-hotspot book-${book}` : "book-title"}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") show();
      }}
      onPointerLeave={event => {
        if (event.pointerType !== "mouse") return;
        // Allow time to cross the small gap between the link and its cover.
        timer.current = window.setTimeout(() => panel.current?.hidePopover?.(), 240);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) panel.current?.hidePopover?.();
      }}>
      <a ref={trigger} className={illustrated ? "book-lens" : "text-link"}
        aria-label={illustrated ? `Preview ${title}` : undefined}
        aria-expanded={open} aria-controls={id} href={url}
        onFocus={event => { if (event.currentTarget.matches(":focus-visible")) show(); }}
        onPointerDown={event => { touch.current = event.pointerType !== "mouse"; }}
        onClick={event => {
          // Mouse and keyboard users can still follow the original title link directly.
          const tapped = event.detail > 0 && touch.current;
          if (!panel.current?.showPopover || (!illustrated && !tapped)) return;
          event.preventDefault();
          show(tapped);
        }}>
        {illustrated ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6M7 10h6M10 7v6" />
          </svg>
        ) : (
          <><cite>{title}</cite>{book === "web3" && " (PDF)"}</>
        )}
      </a>
      <span ref={panel} popover="auto" id={id} className="book-preview"
        onToggle={event => setOpen(event.newState === "open")}>
        <button type="button" aria-label="Close cover" popoverTarget={id} popoverTargetAction="hide">×</button>
        <a href={url}>
          <Image src={cover} alt={`Cover of ${title}`} width={640} height={height}
            loading="eager" fetchPriority="low" unoptimized />
          <span className="text-link">{action}</span>
        </a>
      </span>
    </span>
  );
}
