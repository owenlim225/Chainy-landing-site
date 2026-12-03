import WorldsPrototype from "./worlds-prototype";
import Image from "next/image";
import Link from "next/link";
import ReadingPrototype from "./reading-prototype";
import { FooterIsland } from './footer-island';
import { chainyContact, SiteFooter } from './site-footer';
import { BetaPhoneArt } from "./beta-phone-art";
import { BookToPhone } from "./book-to-phone";
import { MotionToggle } from "./motion-toggle";
import "./homepage-journeys.css";

const apk = "https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing";
const playtest = "https://forms.gle/sfaHHR5cVzp5dgtx9";
const expertReview = "https://forms.gle/ZkNBuTKJkmGJHpCz5";
const hostForm = "https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform";
const encyclopedia = "https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf";

const worlds = [
  { name: "Blockchain", icon: "blockchain", status: "Preview", description: "Discover how blocks connect and how networks check shared records." },
  { name: "AI", icon: "ai", status: "Preview", description: "See how AI learns from examples and practice checking what it gets wrong." },
];

export default function Home() {
  return (
    <div className="homepage" id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <Image src="/chainy/logo.png" alt="Chainy" width={162} height={54} loading="eager" />
          </a>
          <nav aria-label="Main navigation">
            <a className="button primary" href="#worlds">Explore the worlds</a>
            <a className="button primary" href="#validators">Review questions</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Big tech.<br /><em>Little quests.</em></h1>
            <p className="intro">Try the Web3 world in Chainy, an offline Android adventure for learners ages <span className="age-range">12–17</span>.</p>
            <a className="button primary" href="#beta">Join the Android beta <span aria-hidden="true">↓</span></a>
            <a className="text-link hero-host" href="#host">For schools and community groups</a>
            <MotionToggle />
          </div>
          <div className="hero-art">
            <Image src="/chainy/hero-vector.png" alt="Chainy and Cryptita look across the ocean toward a horizon of islands" width={1897} height={829} sizes="100vw" preload />
          </div>
        </section>

        <section className="container pilot-story" aria-labelledby="story-title">
          <article className="feature-row reading-choice">
            <div className="row-copy">
              <h2 id="story-title" tabIndex={-1}>Would you share your recovery phrase?</h2>
              <p>Imagine a message offering a prize if you send your wallet recovery phrase. A digital wallet helps you manage digital items. Its recovery phrase is a secret set of words that gives access to the wallet.</p>
              <p>Keep the phrase private and ignore the message. In Chainy’s Web3 world, you practice spotting risky requests as you explore the island and cross quiz bridges.</p>
            </div>
            <figure className="row-art screenshot-art">
              <Image src="/chainy/gameplay.webp" alt="The Chainy Explorer at a quiz bridge, with the game’s touch controls visible" width={1440} height={666} sizes="(max-width: 700px) 90vw, 510px" />
              <figcaption>Gameplay from Chainy’s Web3 world</figcaption>
            </figure>
          </article>
          <article className="feature-row art-left">
            <div className="row-copy">
              <h3>From reading to practice</h3>
              <p><cite>Code Like a Cook</cite> uses recipes to explain programming. The <a className="text-link" href={encyclopedia}><cite>Web3 Young Learners Encyclopedia</cite> (PDF)</a>, co-created by Cryptita Plays and Bitget, introduces wallets and other Web3 terms. In Chainy you collect terms and put them to use in minigames and quizzes.</p>
            </div>
            <div className="row-art reading-art">
              <ReadingPrototype />
            </div>
          </article>
        </section>

        {process.env.NODE_ENV !== "production" ? <WorldsPrototype /> : <section className="world-section" id="worlds" tabIndex={-1} aria-labelledby="worlds-title">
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
                <div className="row-art practice-art">
                  <BookToPhone />
                </div>
              </li>
              {worlds.map((world) => (
                <li className={`feature-row world-preview ${world.icon === "ai" ? "art-left" : ""}`} key={world.icon}>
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
        </section>}

        <div className="container participation">
          <section className="feature-row action-row beta" id="beta" tabIndex={-1} aria-labelledby="beta-title">
            <div className="row-copy">
              <h2 id="beta-title">Join the Android beta</h2>
              <p>The beta is available through Google Drive for Android.</p>
              <ol className="beta-steps">
                <li>Open the Google Drive folder on your Android device, download the current Chainy APK (the Android installer), and open the file to install it.</li>
                <li>Open Chainy and play the Web3 world. The game works offline.</li>
                <li>Tell us what worked and where you got stuck.</li>
              </ol>
              <div className="actions">
                <a className="button primary" href={apk}>Open Android build in Google Drive</a>
              </div>
              <p className="action-note">Trouble opening or installing the build? <a className="text-link" href={`mailto:${chainyContact}`}>Email Chainy for install help</a>.</p>
              <div className="beta-feedback">
                <a className="text-link" href={playtest}>Already played? Send feedback</a>
                <p>You can reply in English or Tagalog. Google Forms collects your email address. Read the <Link className="text-link" href="/privacy">Privacy notice</Link> before sending feedback.</p>
              </div>
            </div>
            <div className="row-art">
              <svg className="beta-phone" viewBox="0 0 360 260" aria-hidden="true" focusable="false">
                <BetaPhoneArt bob />
              </svg>
            </div>
          </section>
          <section className="feature-row art-left action-row host" id="host" tabIndex={-1} aria-labelledby="host-title">
            <div className="row-copy">
              <h2 id="host-title">Host a beta playtest</h2>
              <p>In this guided pilot, learners ages 12–17 try the Web3 world on Android and share feedback. Chainy and Cryptita Plays help organizers plan the session and share the build.</p>
              <p>Have your name, organization, reply email, location, approximate group size, and availability ready. Your request starts coordination with the team.</p>
              <div className="actions">
                <a className="button primary" href={hostForm}>Request a playtest</a>
              </div>
            </div>
            <div className="row-art">
              <Image className="school-art" src="/chainy/school.svg" alt="" width={520} height={360} sizes="(max-width: 700px) 85vw, 420px" />
            </div>
          </section>
          <section className="feature-row action-row validators" id="validators" tabIndex={-1} aria-labelledby="validators-title">
            <div className="row-copy">
              <h2 id="validators-title">Review Chainy’s questions</h2>
              <p>Educators and subject experts can help check what Chainy teaches. Choose one subject (Web3, Blockchain, or AI) and review all 50 questions for accuracy, clarity, and difficulty. For example, check whether each question has one clear best answer.</p>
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
      </main>

      <FooterIsland />
      <SiteFooter />
    </div>
  );
}
