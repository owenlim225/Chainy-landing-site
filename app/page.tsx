import Image from "next/image";

const apk = "https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing";
const playtest = "https://forms.gle/sfaHHR5cVzp5dgtx9";
const expertReview = "https://forms.gle/ZkNBuTKJkmGJHpCz5";
const hostForm = "https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform";
const pilotDeck = "https://canva.link/g2z998jenakim4q";

const worlds = [
  { name: "Blockchain", icon: "blockchain", status: "Preview", description: "Discover how blocks connect and how networks check shared records." },
  { name: "AI", icon: "ai", status: "Preview", description: "See how AI learns from examples and practice checking what it gets wrong." },
];

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <Image src="/chainy/logo.png" alt="Chainy" width={162} height={54} loading="eager" />
          </a>
          <nav aria-label="Main navigation">
            <a className="button primary" href="#worlds">Explore the worlds</a>
            <a className="button primary" href="#validators">For validators</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Big tech.<br /><em>Little quests.</em></h1>
            <p className="intro">Try the Web3 world in Chainy, an offline Android adventure for learners ages <span className="age-range">12–17</span>.</p>
            <a className="button primary" href="#beta">Join the Android beta <span aria-hidden="true">↓</span></a>
            <a className="text-link hero-host" href="#host">For schools and community groups</a>
          </div>
          <div className="hero-art">
            <Image src="/chainy/hero-vector.png" alt="Chainy and Cryptita look across the ocean toward a horizon of islands" width={1897} height={829} sizes="100vw" preload />
          </div>
        </section>

        <section className="container pilot-story" aria-labelledby="story-title">
          <article className="reading-story">
            <h2 id="story-title">What happens after reading?</h2>
            <p>Cryptita Plays introduces Solidity through cooking in <a className="text-link" href="https://cryptitaplays.com/#learning"><cite>Code Like a Cook</cite></a> and explains key terms in its <a className="text-link" href="https://cryptitaplays.com/#learning"><cite>Web3 Young Learners Encyclopedia</cite></a>. The pilot asks whether young readers can use those ideas to decide what wallet information is safe to share.</p>
            <Image src="/chainy/reading-open-books.png" alt="Chainy and Cryptita reading books together" width={1536} height={1024} sizes="(max-width: 700px) 90vw, 720px" />
          </article>
          <article className="feature-row">
            <div className="row-copy">
              <h3>Try the choice in Chainy</h3>
              <p>Explore the island, ask a robot guide, collect terms in your encyclopedia, and practice with minigames and bridge quizzes. Progress stays on the Android device.</p>
            </div>
            <div className="row-art practice-art">
              <Image src="/chainy/learn-art.png" alt="" width={512} height={512} sizes="(max-width: 700px) 66vw, 285px" />
            </div>
          </article>
        </section>

        <section className="world-section" id="worlds" aria-labelledby="worlds-title">
          <div className="container">
            <h2 id="worlds-title">Explore the worlds</h2>
            <ul className="world-list">
              <li className="feature-row art-left">
                <div className="row-copy">
                  <h3>Web3</h3>
                  <p className="world-status playable">Playable beta</p>
                  <p>Explore wallets, digital assets, and how to spot suspicious messages.</p>
                  <div className="actions"><a className="button primary" href="#beta">Play the Web3 beta</a></div>
                </div>
                <div className="row-art screenshot-art">
                  <Image src="/chainy/gameplay.webp" alt="Chainy gameplay showing the Explorer crossing a bridge on a colorful island" width={1440} height={666} sizes="(max-width: 700px) 90vw, 510px" />
                </div>
              </li>
              {worlds.map((world) => (
                <li className={`feature-row ${world.icon === "ai" ? "art-left" : ""}`} key={world.icon}>
                  <div className="row-copy">
                    <h3>{world.name}</h3>
                    <p className="world-status">{world.status}</p>
                    <p>{world.description}</p>
                  </div>
                  <div className={`row-art world-art ${world.icon}`}>
                    <Image src={`/chainy/${world.icon}.png`} alt="" width={192} height={192} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="container participation">
          <section className="feature-row action-row beta" id="beta" aria-labelledby="beta-title">
            <div className="row-copy">
              <h2 id="beta-title">Join the Android beta</h2>
              <p>Download Chainy, play the Web3 world, then tell us what worked and where you got stuck. You can send feedback in English or Tagalog.</p>
              <div className="actions">
                <a className="button primary" href={apk}>Download the APK</a>
                <a className="text-link" href={playtest}>Send playtest feedback</a>
              </div>
              <p className="action-note">Find the APK in Google Drive.</p>
            </div>
            <div className="row-art">
              <svg className="beta-phone" viewBox="0 0 360 260" aria-hidden="true" focusable="false">
                <g className="beta-phone-float">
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
                </g>
                <g className="beta-download-badge">
                  <circle cx="290" cy="193" r="50" fill="#ffca05" />
                  <circle cx="290" cy="189" r="46" fill="#ffda18" />
                  <path d="M290 164v37m-16-13 16 16 16-16m-35 28h38" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </svg>
            </div>
          </section>
          <section className="feature-row art-left action-row host" id="host" aria-labelledby="host-title">
            <div className="row-copy">
              <h2 id="host-title">Host a beta playtest</h2>
              <p>Schools and community groups can request a guided Web3 pilot. The Chainy team coordinates with Cryptita Plays, shares the Android build, and gathers feedback after learners play.</p>
              <div className="actions">
                <a className="button primary" href={hostForm}>Request a playtest</a>
                <a className="text-link" href={pilotDeck}>View the pilot deck</a>
              </div>
            </div>
            <div className="row-art">
              <Image src="/chainy/host-art.png" alt="" width={512} height={512} sizes="(max-width: 700px) 66vw, 285px" />
            </div>
          </section>
          <section className="feature-row action-row validators" id="validators" aria-labelledby="validators-title">
            <div className="row-copy">
              <h2 id="validators-title">Become a validator</h2>
              <p>Are you an educator or a professional in Web3, Blockchain, or AI? Choose one subject and review 50 questions for accuracy, clarity, and difficulty.</p>
              <div className="actions">
                <a className="button primary" href={expertReview}>Start the expert review</a>
              </div>
            </div>
            <div className="row-art">
              <Image src="/chainy/validator-checklist.svg" alt="" width={512} height={512} sizes="(max-width: 700px) 66vw, 285px" />
            </div>
          </section>
        </div>
        <section className="container" aria-labelledby="thanks-title">
          <div className="thank-you">
            <div>
              <h2 id="thanks-title">A thank-you from Chainy</h2>
              <p>Selected expert validators and beta testers may be invited to appear in Chainy as a custom animal avatar. It’s our way of thanking you for helping improve the game.</p>
            </div>
            <figure>
              <Image src="/chainy/thank-you-avatar.webp" width={512} height={512} sizes="192px" alt="A cartoon tarsier wearing a blue scarf and a star pin" />
              <figcaption>Example animal avatar</figcaption>
            </figure>
          </div>
        </section>
        <section className="container partner" aria-labelledby="partner-title">
          <Image src="/chainy/cryptita.png" alt="" width={210} height={62} />
          <div>
            <h2 id="partner-title">Meet Cryptita Plays</h2>
            <p>Cryptita Plays is a nonprofit based in Cavite that brings Web3 education to young people with limited access to technology. Its Mini Library and Outreach Program helps coordinate Chainy’s school and community pilot.</p>
            <div className="actions">
              <a href="https://www.cryptitaplays.org/">Website</a>
              <a href="https://www.linkedin.com/company/cryptitaplays/">LinkedIn</a>
              <a href="https://www.facebook.com/cryptitaplays/">Facebook</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <a href="#top">Chainy</a>
        <p>Built by IT13 at the University of Perpetual Help System JONELTA.</p>
      </footer>
    </div>
  );
}
