import { BackToTop } from "./back-to-top";
import { SiteHeader } from "./site-header";
import { WorldsSection } from "./worlds-section";
import Image from "next/image";
import ReadingPrototype from "./reading-prototype";
import { FooterIsland } from './footer-island';
import { SiteFooter } from './site-footer';
import { BetaPhoneArt } from "./beta-phone-art";
import { BookToPhone } from "./book-to-phone";
import { SceneMotion } from "./scene-motion";
import "./homepage-journeys.css";

const apk = "https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing";
const playtest = "https://forms.gle/sfaHHR5cVzp5dgtx9";
const expertReview = "https://forms.gle/ZkNBuTKJkmGJHpCz5";
const hostForm = "https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform";
const codeLikeACook = "https://cryptitaplays.com/#learning";
const encyclopedia = "https://www.bitgetapps.com/general-landing-static/client/img/blockchain4youth/web3.pdf";

export default function Home() {
  return (
    <div className="homepage" id="top" tabIndex={-1}>
      <SceneMotion />
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">The adventure continues <em>after the book</em></h1>
            <p className="intro">Put what you read into practice with Chainy, an offline Android game for learners ages <span className="age-range">12–17</span>.</p>
            <a className="button primary" href="#beta">Join the Android beta <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art">
            <Image src="/chainy/hero-panorama.png" alt="Chainy and Cryptita look across the ocean toward a horizon of islands" width={2172} height={724} sizes="100vw" preload />
          </div>
        </section>

        <section className="container pilot-story" id="story" tabIndex={-1} aria-labelledby="story-title">
          <section className="feature-row reading-to-practice" aria-labelledby="story-title">
            <div className="row-copy">
              <h2 id="story-title" tabIndex={-1}>What comes after the books?</h2>
              <p><a className="text-link" href={codeLikeACook}><cite>Code Like a Cook</cite></a> and the <a className="text-link" href={encyclopedia}><cite>Web3 Young Learners Encyclopedia</cite> (PDF)</a> introduce the basics. After reading, learners need a clear next step: a chance to practice, get feedback, and revisit what they learned.</p>
              <p>It’s hard to find games that teach Web3, blockchain, and AI fundamentals to learners ages <span className="age-range">12–17</span>.</p>
            </div>
            <div className="row-art reading-art" data-motion-scene>
              <ReadingPrototype />
            </div>
          </section>
          <section className="feature-row art-left" aria-labelledby="meet-chainy-title">
            <div className="row-copy">
              <h2 id="meet-chainy-title">Meet Chainy</h2>
              <p>Chainy brings the fundamentals of Web3, blockchain, and AI to life through play.</p>
              <p>Explore guided lessons, apply what you learn in minigames and challenges, and check your understanding with quizzes that give instant feedback.</p>
            </div>
            <div className="row-art practice-art">
              <BookToPhone />
            </div>
          </section>
        </section>

        <WorldsSection />

        <div className="container participation">
          <section className="feature-row action-row beta" id="beta" tabIndex={-1} aria-labelledby="beta-title">
            <div className="row-copy">
              <h2 id="beta-title">Join the Android beta</h2>
              <ol className="beta-steps">
                <li>Get the Chainy installer (APK) from Google Drive.</li>
                <li>Open the file on your Android device to install Chainy.</li>
                <li>Explore the Web3 world and share what worked or where you got stuck.</li>
              </ol>
              <div className="actions">
                <a className="button primary" href={apk}>Open Android build in Google Drive</a>
              </div>
              <div className="beta-feedback">
                <a className="text-link" href={playtest}>Already played? Send feedback</a>
              </div>
            </div>
            <div className="row-art" data-motion-scene>
              <svg className="beta-phone" viewBox="0 0 360 260" aria-hidden="true" focusable="false">
                <BetaPhoneArt bob />
              </svg>
            </div>
          </section>
          <section className="feature-row art-left action-row host" id="host" tabIndex={-1} aria-labelledby="host-title">
            <div className="row-copy">
              <h2 id="host-title">Host a beta playtest</h2>
              <p>Bring Chainy to your school or community group. Run a guided Web3 playtest for ages 12–17 with support from Chainy and Cryptita Plays. Scan learners’ in-game QR codes to collect their results.</p>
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
              <p>Help make Chainy’s quizzes clearer for learners. Choose Web3, Blockchain, or AI and review 50 questions for accuracy, clarity, and difficulty.</p>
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
            <p>Selected reviewers and beta testers may receive a custom animal avatar that appears in Chainy.</p>
          </div>
          <div className="thanks-friends" aria-hidden="true" data-motion-scene>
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
      <BackToTop />
    </div>
  );
}
