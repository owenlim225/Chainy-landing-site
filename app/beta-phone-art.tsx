export function BetaPhoneArt({ bob = false }: { bob?: boolean }) {
  return (
    <>
      <g className={bob ? "beta-phone-float" : undefined}>
        <rect x="24" y="32" width="312" height="192" rx="42" fill="#9b78e9" />
        <rect x="30" y="38" width="300" height="180" rx="37" fill="#ac8af0" />
        <rect x="54" y="54" width="248" height="148" rx="23" fill="#76d0f1" />
        <path d="M54 143c22-24 43-17 55-38 12-20 35-9 48-20 20-17 50-11 57 5 9 18 28 8 43 19 18 12 30 10 45 7v46H54z" fill="#8ed84e" />
        <path d="M54 153c23-19 43-12 62-23 8 14-3 30-25 34-15 4-25 0-37-2zM194 176c11-18 39-21 54-13 16 9 37 4 54-5v25c-21 8-45 4-61 8-24 6-43 0-47-15z" fill="#fff0b8" />
        <path d="M204 177c7-18 27-27 41-20 17 8 34 4 57-4v24c-18 10-38 6-56 10-20 5-36 1-42-10z" fill="#8ed84e" />
        <path d="M193 103c2-18 13-25 22-16 6-19 20-16 25 5 5 15-1 18-15 18h-22c-8 0-12-2-10-7zM83 132c1-12 8-18 15-12 4-14 14-12 18 3 4 11 0 14-10 14H91c-6 0-9-2-8-5zM228 171c2-12 9-17 16-12 4-13 14-11 18 4 3 10 0 13-10 13h-16c-6 0-9-2-8-5z" fill="#25a865" />
        <path d="M128 143c15-25 38-38 61-38 25 0 48 13 62 38l-18 8c-10-18-25-27-44-27-18 0-33 9-43 27z" fill="#ad7cea" />
        <path d="M128 143c14-8 24-7 34 3l8 10 2-12c3-11 12-16 20-16 10 0 17 6 19 16l3 12 8-10c9-10 19-11 29-3v10c-14 7-23 3-31-3l-6 8h-14v-13c0-7-4-10-9-10s-9 3-9 10v13h-14l-6-8c-11 7-22 10-34 3z" fill="#8258c9" />
        <rect x="16" y="103" width="8" height="52" rx="4" fill="#7852c2" />
        <circle cx="319" cy="128" r="7" fill="#7956c4" />
        <path d="M70 78c3-8 9-13 17-15" fill="none" stroke="#c8f4ff" strokeWidth="8" strokeLinecap="round" />
        <image href="/chainy/logo.png" x="116" y="59" width="124" height="41" />
      </g>
      <g className={bob ? "beta-download-badge" : undefined}>
        <circle cx="290" cy="193" r="50" fill="#ffca05" />
        <circle cx="290" cy="189" r="46" fill="#ffda18" />
        <path d="M290 164v37m-16-13 16 16 16-16m-35 28h38" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}
