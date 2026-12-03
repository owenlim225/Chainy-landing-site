import Image from "next/image";
import { BetaPhoneArt } from "./beta-phone-art";
import { BookToPhone } from "./book-to-phone";
import { StoreSoon } from "./store-soon";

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
              <BookToPhone />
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
                <BetaPhoneArt bob />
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
              <Image className="school-art" src="/chainy/school.svg" alt="" width={520} height={360} sizes="(max-width: 700px) 85vw, 420px" />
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
        <section id="thanks" className="thanks-celebration" aria-labelledby="thanks-title">
          <div className="thanks-celebration-copy">
            <h2 id="thanks-title">A thank-you from Chainy</h2>
            <p>Selected expert validators and beta testers may be invited to appear in Chainy as a custom animal avatar. It’s our way of thanking you for helping improve the game.</p>
            <p className="thanks-celebration-tagline">Big ideas, little adventures, together.</p>
            <StoreSoon />
          </div>
          <div className="thanks-friends" aria-hidden="true">
            <span className="thanks-friend friend-fox" /><span className="thanks-friend friend-penguin" /><span className="thanks-friend friend-rabbit" /><span className="thanks-friend friend-turtle" /><span className="thanks-friend friend-panda" />
            <svg className="thanks-symbol symbol-star" viewBox="0 0 48 48"><path fill="#ffc928" d="m24 3 6.5 13.3 14.7 2.1-10.6 10.3 2.5 14.6L24 36.4l-13.1 6.9 2.5-14.6L2.8 18.4l14.7-2.1z" /></svg>
            <svg className="thanks-symbol symbol-heart" viewBox="0 0 48 48"><path fill="#f57891" d="M24 42 7 26C-3 16 11 2 24 15 37 2 51 16 41 26Z" /></svg>
            <svg className="thanks-symbol symbol-note" viewBox="0 0 48 48"><path fill="#8f72e8" d="M23 7v23.3a8 8 0 1 1-5-7.4V12l20-5v18.3a8 8 0 1 1-5-7.4V5z" /></svg>
            <svg className="thanks-symbol symbol-sparkle" viewBox="0 0 48 48"><path fill="#42b7ed" d="M24 2c2 13 5 18 20 22-15 4-18 9-20 22-3-13-6-18-20-22C18 20 21 15 24 2Z" /></svg>
            <svg className="thanks-symbol symbol-leaf" viewBox="0 0 48 48"><path fill="#54c889" d="M6 37C4 18 16 6 42 7c0 24-12 37-36 30Z" /><path d="M9 36 31 18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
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
