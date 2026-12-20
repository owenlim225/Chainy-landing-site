// All three screens share a 480 × 228 viewBox. Each activity has a complete
// resting pose so the same artwork also works with reduced motion.
function Sparks() {
  return (
    <path className="world-sparks" d="M-22 -5l-6 -9M0 -10v-12M22 -5l6 -9"
      stroke="#ffbc16" strokeWidth="8" strokeLinecap="round" fill="none" />
  );
}

const bins = [
  { asset: "note", body: "#067ded", lip: "#29abff", inside: "#0559bc" },
  { asset: "star", body: "#ff9200", lip: "#ffca13", inside: "#da7200" },
  { asset: "token", body: "#8537cf", lip: "#b56bf6", inside: "#6722ac" },
];

export function SortAssets() {
  return (
    <>
      <defs>
        <g id="sort-note" transform="rotate(-12)">
          <rect x="-49" y="-26" width="98" height="52" rx="6" fill="#26a65f" />
          <path d="M-41-8q9 0 10-11h62q0 11 10 11V8q-10 0-10 11h-62q-1-11-10-11Z" fill="#a2ed9a" />
          <circle r="14" fill="#26a65f" />
        </g>
        <g id="sort-star">
          <circle cy="4" r="32" fill="#f3a008" />
          <circle r="32" fill="#ffc414" />
          <path fill="#fffbe8" d="M-4-19q4-8 8 0l5 10 11 2q9 1 2 8l-8 8 2 11q1 7-6 3L0 18l-10 5q-8 4-6-4l2-10-8-8q-7-7 2-8l11-2Z" />
        </g>
        <g id="sort-token" transform="rotate(15)">
          <circle cy="4" r="33" fill="#dc6600" />
          <circle r="33" fill="#ff8b08" />
          <path d="M-14-16H4C21-16 21 0 4 0H-8M4 0c18 0 18 16 0 16h-18M-8-22v44M3-22v6M3 16v6"
            fill="none" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      </defs>
      {bins.map(({ asset, body, lip, inside }, index) => (
        <g className="world-drop" key={asset} transform={`translate(${100 + index * 140} 0)`}>
          <path className="world-arrow" d="M0 89v21m-11-10 11 11 11-11"
            stroke="#206be1" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <g className="world-bin">
            <rect x="-58" y="126" width="116" height="32" rx="14" fill={lip} />
            <rect x="-49" y="133" width="98" height="19" rx="9" fill={inside} />
          </g>
          <g transform="translate(0 50)">
            <use className="world-asset" href={`#sort-${asset}`} />
          </g>
          <g className="world-bin">
            <path d="M-55 146H55L49 200Q48 214 34 214H-34Q-48 214-49 200Z" fill={body} />
            <path d="M-47 207Q39 207 52 169L49 200Q48 214 34 214H-34Q-44 214-47 207" fill={inside} opacity=".45" />
            <rect x="-58" y="146" width="116" height="12" rx="6" fill={lip} />
            <use href={`#sort-${asset}`} transform="translate(0 185) scale(.66)" />
          </g>
          <g transform="translate(0 120)"><Sparks /></g>
        </g>
      ))}
    </>
  );
}

const records = ["#0a9ff5", "#ffbc1d", "#9652ed"];

export function ConnectRecords() {
  return (
    <>
      <rect x="38" y="171" width="404" height="43" rx="22" fill="#bee4fe" />
      {records.map((color, index) => (
        <g className="world-step" key={color} transform={`translate(${92 + index * 148} 0)`} color={color}>
          <rect x="-55" y="40" width="110" height="110" rx="25" fill="#f5e2b3" />
          <circle cy="192" r="17" fill="white" />
          <circle cy="192" r="9" fill="currentColor" />
          <g className="world-sequence">
            {index < 2 && (
              <path className="world-link" d="M48 95h52" stroke="#2fba8e" strokeWidth="16"
                strokeLinecap="round" pathLength="1" />
            )}
            <g transform="translate(0 95)">
              <g className="world-record">
                <rect x="-55" y="-55" width="110" height="110" rx="25" fill="currentColor" />
                <path d="M-53 15Q-40 47 1 47H30Q51 47 55 24V30Q55 55 30 55H-30Q-55 55-55 30Z" fill="#402070" opacity=".14" />
                <path d="M-42-27q2-13 16-15" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" opacity=".65" />
                <path d="M-22-35H9L31-14V26Q31 35 22 35H-22Q-31 35-31 26V-26Q-31-35-22-35" fill="#fff" opacity=".92" />
                <path d="M9-35V-21Q9-14 16-14H31Z" fill="currentColor" opacity=".37" />
                <path d="M-17-18H-4M-17-5H16M-17 8H16M-17 21H2" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </g>
            </g>
            <g transform="translate(0 35)"><Sparks /></g>
            <g transform="translate(0 192)">
              <g className="world-check">
                <circle r="23" fill="#05a578" />
                <path d="M-10 0l7 7L10-8" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </g>
        </g>
      ))}
    </>
  );
}

export function LabelExamples() {
  return (
    <>
      <defs>
        <g id="label-calendar">
          <rect x="-41" y="-38" width="82" height="76" rx="17" fill="#a0deff" />
          <rect x="-24" y="-19" width="48" height="42" rx="7" fill="#1265db" />
          <rect x="-19" y="-6" width="38" height="24" rx="3" fill="white" />
          <path d="M-12-23v8M12-23v8M-11 1h.1M0 1h.1M11 1h.1M-11 11h.1M0 11h.1M11 11h.1"
            stroke="#1265db" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g id="label-search">
          <rect x="-41" y="-38" width="82" height="76" rx="17" fill="#c7afff" />
          <circle cx="6" cy="-6" r="16" fill="#eadfff" stroke="#7743d6" strokeWidth="8" />
          <path d="M-6 6l-16 16" stroke="#7743d6" strokeWidth="11" strokeLinecap="round" />
        </g>
        <g id="label-parcel">
          <rect x="-59" y="-45" width="118" height="90" rx="15" fill="#d57a31" />
          <rect x="-59" y="-45" width="118" height="80" rx="15" fill="#e58b37" />
          <rect x="-59" y="-45" width="118" height="24" rx="12" fill="#ffb54d" />
          <path d="M-8-45H17L8-17H-17Z" fill="#ffe2a1" />
          <rect x="-29" y="-10" width="58" height="48" rx="10" fill="#ffdfab" />
        </g>
      </defs>
      <use href="#label-calendar" x="389" y="62" />
      <use href="#label-search" x="389" y="166" />
      {/* Paint from right to left so a label always travels over its neighbors. */}
      {["calendar", "search", "calendar", "search"].map((label, i) => (
        <g className="world-delivery" key={i} transform={`translate(${i < 2 ? 240 : 106} ${i % 2 ? 166 : 62})`}>
          <use href="#label-parcel" />
          <g className="world-label">
            <use href={`#label-${label}`} />
          </g>
          <g transform="translate(0 -24)"><Sparks /></g>
          <g className="world-pointer">
            <path fill="white" stroke="#548efa" strokeWidth="4"
              d="M23 39 8 17C2 7 14 1 20 9l10 13q5-4 10-1c10-4 20 0 23 15 6 25-20 39-38 26L10 50C1 41 10 33 23 39Z" />
          </g>
        </g>
      ))}
    </>
  );
}
