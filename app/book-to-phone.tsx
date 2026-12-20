"use client";

import { useEffect, useRef } from "react";
import { BetaPhoneArt } from "./beta-phone-art";

const duration = "5s";
const cubic = "0.65 0 0.35 1";
const hold = "0 0 1 1";
const playback = { dur: duration, begin: "indefinite" };

// Each pair uses the same path commands so the sides, spine, and corners
// interpolate together. The end coordinates match the shared phone artwork.
const cover = "M62 99 C91 99 146 113 180 133 C214 113 269 99 298 99 Q321 99 321 125 L316 205 Q316 227 293 232 L207 247 Q180 259 153 247 L67 232 Q44 227 44 205 L39 125 Q39 99 62 99 Z";
const frame = "M66 32 C98 32 146 32 180 32 C214 32 262 32 294 32 Q336 32 336 74 L336 182 Q336 224 294 224 L207 224 Q180 224 153 224 L66 224 Q24 224 24 182 L24 74 Q24 32 66 32 Z";
const pages = "M71 94 C103 83 146 94 180 121 C214 94 257 83 289 94 Q309 101 308 112 L301 120 Q298 124 279 126 L204 143 Q180 155 156 143 L81 126 Q62 124 59 120 L52 112 Q51 101 71 94 Z";
const screen = "M77 54 C103 54 146 54 180 54 C214 54 257 54 279 54 Q302 54 302 77 L302 179 Q302 202 279 202 L204 202 Q180 202 156 202 L77 202 Q54 202 54 179 L54 77 Q54 54 77 54 Z";

function MorphShape({ from, to, bookColor, phoneColor }: {
  from: string;
  to: string;
  bookColor: string;
  phoneColor: string;
}) {
  const morph = {
    ...playback,
    keyTimes: "0;0.32;0.49;0.72;0.89;1",
    calcMode: "spline",
    keySplines: [hold, cubic, hold, cubic, hold].join(";"),
  };

  return (
    <path d={from} fill={bookColor}>
      <animate attributeName="d" values={[from, from, to, to, from, from].join(";")} {...morph} />
      <animate attributeName="fill" values={[bookColor, bookColor, phoneColor, phoneColor, bookColor, bookColor].join(";")} {...morph} />
    </path>
  );
}

const cards = [
  { color: "#9252eb", x: 103, y: 76, angle: -18, entrance: "-38 -43", landing: "67 80",
    icon: "M-23 1c0-10 5-17 13-17h20c8 0 13 7 13 17 0 7-4 11-9 9-5-2-8-6-14-6s-9 4-14 6c-5 2-9-2-9-9Z",
    marks: <><path d="M-12-9v10m-5-5h10" fill="none" stroke="#9252eb" strokeWidth="4" strokeLinecap="round" /><circle cx="9" cy="-6" r="2.7" fill="#9252eb" /><circle cx="15" cy="-1" r="2.7" fill="#9252eb" /></> },
  { color: "#ffc914", x: 180, y: 57, angle: -5, entrance: "0 -61", landing: "0 98",
    icon: "M-25-5 0-18 25-5 0 7Zm8 8 17 8 17-8v10c-9 8-25 8-34 0Z",
    marks: <path d="M22-5v13" stroke="#fff8e7" strokeWidth="4" strokeLinecap="round" /> },
  { color: "#fb5968", x: 257, y: 76, angle: 17, entrance: "38 -43", landing: "-67 80",
    icon: "M-18-13h12c-2-3-1-10 6-10s8 7 6 10h12v11c-3-2-10-1-10 6s7 8 10 6v10H6c2-4 1-10-6-10s-8 6-6 10h-12V9c4 3 10 1 10-5s-6-8-10-5Z" },
];

export function BookToPhone() {
  const artwork = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = artwork.current;
    if (!svg || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = svg.querySelectorAll<SVGAnimationElement>("animate, animateTransform");
    const visiblePortion = 0.25;
    let played = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || entry.intersectionRatio < visiblePortion || preference.matches || played) return;

      played = true;
      observer.disconnect();
      for (const animation of animations) animation.beginElement();
    }, { threshold: visiblePortion });

    const updatePlayback = () => {
      if (preference.matches) {
        observer.disconnect();
        if (played) {
          for (const animation of animations) animation.endElement();
        }
      } else if (!played) {
        observer.observe(svg);
      }
    };

    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <svg ref={artwork} viewBox="0 -22 360 284" aria-hidden="true" focusable="false">
      {cards.map(({ color, x, y, angle, entrance, landing, icon, marks }) => (
        <g key={color} opacity="0">
          <animateTransform attributeName="transform" type="translate" values={`${entrance};${entrance};${landing};${landing}`}
            keyTimes="0;0.09;0.23;1" calcMode="spline" keySplines={`${hold};${cubic};${hold}`} {...playback} />
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.09;0.12;0.20;0.23;1" {...playback} />
          <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect x="-37" y="-35" width="74" height="90" rx="13" fill={color} />
            <path d={icon} fill="#fff8e7" />
            {marks}
          </g>
        </g>
      ))}

      <MorphShape from={cover} to={frame} bookColor="#0babaa" phoneColor="#9b78e9" />
      <MorphShape from={pages} to={screen} bookColor="#fff1ce" phoneColor="#76d0f1" />

      <g>
        <animate attributeName="opacity" values="1;1;0;0;1;1" keyTimes="0;0.32;0.43;0.78;0.89;1" {...playback} />
        <path d="M46 119 Q55 113 78 121 L156 145 Q180 157 204 145 L284 121 Q306 114 314 119 Q308 129 287 134 L203 155 Q180 164 157 155 L73 134 Q54 129 46 119Z" fill="#30c5b8" />
        <path d="M158 155 Q180 164 202 155 L202 249 Q180 259 158 249Z" fill="#079593" />
        <path d="M62 148 Q64 139 73 139 Q83 140 78 149 L69 160 Q59 166 59 158Z" fill="#79e1d4" />
        <path d="M257 158 Q262 148 268 158 L274 170 288 172 Q298 173 292 181 L281 191 284 205 Q286 215 277 211 L264 205 251 212 Q242 216 243 207 L246 192 235 182 Q228 175 237 172 L251 170Z" fill="#ffd126" />
        <path d="M86 231 114 237 110 259 97 251 83 255ZM244 237 271 230 277 255 263 252 250 259Z" fill="#ffd126" />
      </g>

      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.45;0.49;0.72;0.76;1" {...playback} />
        <BetaPhoneArt />
      </g>
    </svg>
  );
}
