import Image from "next/image";
import { BookPreview } from "./book-preview";

function Library() {
  return (
    <svg viewBox="0 0 600 450" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="library-sky" x2="0" y2="1">
          <stop stopColor="#77d4ff" />
          <stop offset="1" stopColor="#e4f8ff" />
        </linearGradient>
        <clipPath id="library-window">
          <path d="M174 270V158a126 126 0 0 1 252 0v112Z" />
        </clipPath>
        <g id="library-book">
          <rect width="23" height="69" rx="5" fill="currentColor" />
          <path d="M5 11h13M5 56h13" stroke="white" strokeWidth="5" opacity=".66" />
        </g>
        <g id="library-stack">
          <rect width="78" height="20" rx="9" fill="currentColor" />
          <rect x="9" y="5" width="69" height="10" rx="4" fill="#fff7df" />
        </g>
        <g id="library-shelf">
          <rect x="6" y="9" width="175" height="212" rx="12" fill="#eea65b" />
          <rect x="19" y="13" width="149" height="184" fill="#c9794c" />
          <rect x="19" y="30" width="149" height="70" fill="#dc9158" />
          <rect x="19" y="127" width="149" height="70" fill="#dc9158" />
          <rect width="187" height="21" rx="10" fill="#ffcd79" />
          <rect x="6" y="100" width="175" height="14" rx="5" fill="#ffca76" />
          <rect x="6" y="197" width="175" height="15" rx="6" fill="#ffca76" />
        </g>
      </defs>

      {/* The window looks out on the same sky as the shore. */}
      <path fill="#ffe8b6" d="M40 334V206Q40 73 164 54Q295-49 436 54Q560 73 560 206V334Z" />
      <path fill="#fffdf5" d="M159 283V158a141 141 0 0 1 282 0v125Z" />
      <g clipPath="url(#library-window)">
        <rect x="174" y="32" width="252" height="238" fill="url(#library-sky)" />
        <circle cx="344" cy="78" r="24" fill="#ffe26c" />
        <g className="library-clouds" fill="white">
          <path d="M177 139q-15-26 16-30a32 32 0 0 1 62 0q25-3 21 30Z" />
          <path d="M312 122q-5-21 21-21a23 23 0 0 1 44-1q26-6 27 22Z" />
        </g>
        <path d="M300 27v246M164 158h275" stroke="#fffdf5" strokeWidth="12" />
      </g>
      <rect x="145" y="264" width="310" height="23" rx="10" fill="#fffdf5" />

      {/* Two low bookcases on the floor, with a plant and a stack of books. */}
      <ellipse cx="300" cy="363" rx="296" ry="76" fill="#ffda94" />
      <ellipse cx="300" cy="346" rx="271" ry="22" fill="#eaac66" />
      <use href="#library-shelf" x="16" y="125" />
      <use href="#library-shelf" x="397" y="125" />
      <g transform="translate(39 225)">
        <use href="#library-book" y="-69" color="#6e75ec" />
        <use href="#library-book" transform="translate(24 -61) scale(1 .89)" color="#ff8694" />
        <use href="#library-book" transform="translate(48 -76) scale(1 1.1)" color="#28b7ac" />
        <use href="#library-book" transform="translate(101 -70) rotate(20)" color="#ffc443" />
        <use href="#library-book" x="8" y="28" color="#45bbec" />
        <use href="#library-book" transform="translate(33 36) scale(1 .89)" color="#fac948" />
        <use href="#library-book" x="58" y="28" color="#e67282" />
      </g>
      <g transform="translate(560 225)">
        <use href="#library-book" transform="translate(-23 -64) scale(1 .93)" color="#38bfb2" />
        <use href="#library-book" transform="translate(-47 -73) scale(1 1.06)" color="#6c8ff1" />
        <use href="#library-book" transform="translate(-71 -64) scale(1 .93)" color="#ffbf3e" />
        <use href="#library-book" transform="translate(-120 -61) rotate(-24)" color="#ff7e90" />
        <use href="#library-stack" x="-76" y="77" color="#688dec" />
        <use href="#library-stack" x="-85" y="57" color="#ffbd3b" />
        <use href="#library-stack" x="-77" y="37" color="#ec7886" />
      </g>
      <use href="#library-stack" x="451" y="105" color="#8191f9" />
      <use href="#library-stack" x="464" y="85" color="#2fc4a4" />
      <g transform="translate(95 125)">
        <path fill="#12a778" d="M-2-26Q-44-31-46-63Q-10-63-2-26M0-27Q-23-64 0-89Q24-71 0-27" />
        <path fill="#69c944" d="M0-29Q3-70 43-70Q39-30 0-29" />
        <path fill="#f17d67" d="M-31-36H31L25-10Q23 0 13 0H-13Q-23 0-25-10Z" />
        <rect x="-35" y="-41" width="70" height="15" rx="7" fill="#ff9b7b" />
      </g>

      <ellipse cx="300" cy="385" rx="253" ry="61" fill="#599cd5" />
      <ellipse cx="300" cy="378" rx="253" ry="61" fill="#93ddf9" />
      <ellipse cx="300" cy="378" rx="232" ry="50" fill="#64bfed" stroke="#d4f6ff" strokeWidth="5" />
      <g fill="#346cac" opacity=".5">
        <ellipse cx="185" cy="394" rx="74" ry="13" />
        <ellipse cx="382" cy="394" rx="107" ry="16" />
      </g>
    </svg>
  );
}

export function ReadingScene() {
  return (
    <div className="landing-reading-art" data-motion-scene>
      <Library />
      <Image className="island-readers" src="/chainy/reading-open-books.png"
        alt="Chainy and Cryptita sit on a library rug reading their books"
        width={1536} height={1024} sizes="(max-width: 760px) 70vw, (max-width: 1400px) 32vw, 425px" />
      <BookPreview book="cook" illustrated />
      <BookPreview book="web3" illustrated />
    </div>
  );
}
