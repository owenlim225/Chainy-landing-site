export function ValidatorChecklist() {
  return (
    <svg className="checklist-art" aria-hidden="true" focusable="false" viewBox="0 0 512 512">
      <rect x="77" y="103" width="313" height="347" rx="57" fill="#7435cf"/>
      <rect x="77" y="103" width="313" height="334" rx="57" fill="#9754e8"/>
      <path d="M105 146 Q112 132 124 128" fill="none" stroke="#cfabff" strokeWidth="20" strokeLinecap="round"/>
      <rect x="115" y="147" width="236" height="261" rx="25" fill="#fff2e1"/>
      <path d="M157 116 Q157 94 182 91 Q190 50 236 50 Q280 50 288 91 Q315 94 315 116 L315 135 Q315 156 294 156 H178 Q157 156 157 135 Z" fill="#ffb800"/>
      <path d="M157 116 Q157 94 182 91 Q190 50 236 50 Q280 50 288 91 Q315 94 315 116 L315 126 Q315 141 296 141 H176 Q157 141 157 126 Z" fill="#ffcc00"/>
      <circle cx="236" cy="91" r="12" fill="#fff6a8"/>
      <g stroke="#7bd0ad" strokeWidth="21" strokeLinecap="round">
        <path d="M218 212 H314"/><path d="M218 278 H314"/><path d="M218 344 H286"/>
      </g>
      <path className="checklist-mark first" pathLength="100" d="M149 210 L161 221 L190 193"/>
      <path className="checklist-mark second" pathLength="100" d="M149 276 L161 287 L190 259"/>
      <path className="checklist-mark third" pathLength="100" d="M149 342 L161 353 L190 325"/>
      <g className="checklist-pencil">
        <path d="M280 384 L366 260 Q382 235 403 246 L421 258 Q445 273 431 295 L340 422 L278 450 Z" fill="#ffb900"/>
        <path d="M280 384 L365 268 L396 290 L309 406 Z" fill="#ffcf00"/>
        <path d="M365 268 L377 251 Q390 236 407 247 L422 258 Q443 272 432 290 L420 306 Z" fill="#ff5d65"/>
        <path d="M354 284 L365 268 L420 306 L409 322 Z" fill="#ffce76"/>
        <path d="M280 384 Q314 391 340 422 L278 450 Z" fill="#ffe1a5"/>
        <path d="M281 420 Q300 423 310 436 L278 450 Z" fill="#268e79"/>
      </g>
    </svg>
  );
}
