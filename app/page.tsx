import Image from "next/image";
import Link from "next/link";
import { BackToTop } from "./back-to-top";
import { BetaPhoneArt } from "./beta-phone-art";
import { BookPreview } from "./book-preview";
import { BookToPhone } from "./book-to-phone";
import { FooterIsland } from "./footer-island";
import { IslandHero, Shoreline } from "./island-hero";
import { ReadingScene } from "./reading-scene";
import { SceneMotion } from "./scene-motion";
import { SchoolArt } from "./school-art";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ValidatorChecklist } from "./validator-checklist-art";
import { WorldsSection } from "./worlds-section";
import "./homepage-journeys.css";

const apk = "https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing";
const playtest = "https://forms.gle/sfaHHR5cVzp5dgtx9";
const expertReview = "https://forms.gle/ZkNBuTKJkmGJHpCz5";
const hostForm = "https://docs.google.com/forms/d/e/1FAIpQLSd8xFWsu_6Z2zAMS-QAFnit0sVLN-Ut_nLKg1BivljfDuYQcA/viewform";

function Problem() {
  return (
    <section className="landing-problem" id="story" data-landing-stage="problem" tabIndex={-1} aria-labelledby="story-title">
      <div className="landing-shell landing-scene">
        <div className="landing-stage-copy">
          <h2 id="story-title" tabIndex={-1}>What comes <span>after the books?</span></h2>
          <p className="landing-books">
            <BookPreview book="cook" /> uses recipes to explain coding.{" "}
            The <BookPreview book="web3" /> introduces ideas like digital wallets.
          </p>
          <p>Now imagine a friend wants to send you a digital token. <strong>Which wallet details would you share?</strong></p>
          <p>A book can explain the rules. It can’t show you what happens when you choose or give you feedback on the spot.</p>
        </div>
        <ReadingScene />
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section className="landing-solution" id="solution" data-landing-stage="solution" tabIndex={-1} aria-labelledby="meet-chainy-title">
      <div className="landing-shell landing-scene">
        <div className="landing-stage-copy">
          <h2 id="meet-chainy-title">Meet <span>Chainy</span></h2>
          <p>Chainy turns ideas from both books into interactive scenes across three islands. On Web3 Island, you can try that choice with a pretend wallet.</p>
          <ol className="landing-learning-steps">
            <li><strong>See how it works</strong><p>An island guide shows you the parts of a digital wallet.</p></li>
            <li><strong>Make your choice</strong><p>Play a minigame and decide what to share and what to keep private.</p></li>
            <li><strong>Get instant feedback</strong><p>A review quiz checks each answer and explains any mistakes.</p></li>
          </ol>
        </div>
        <div className="landing-practice-art" data-motion-scene>
          <span className="sky-cloud" aria-hidden="true" />
          <span className="glint" aria-hidden="true" />
          <BookToPhone />
        </div>
      </div>
    </section>
  );
}

function BetaSteps() {
  return (
    <section className="landing-beta" id="beta" data-landing-stage="cta" tabIndex={-1} aria-labelledby="beta-title">
      <div className="landing-shell landing-scene">
        <div className="landing-stage-copy">
          <h2 id="beta-title">Join the <span>Android beta</span></h2>
          <ol className="landing-install-steps">
            <li><strong>Download the APK</strong> from Google Drive. It’s the Android installation file. Downloads and updates need internet access.</li>
            <li><strong>Open the file</strong> on your Android device to install Chainy. Then you can play offline.</li>
            <li><strong>Play the Web3 world for this beta.</strong> Tell us in English or Tagalog what worked and where you got stuck.</li>
          </ol>
          <div className="actions">
            <a className="button primary" href={apk}>Open Google Drive folder</a>
            <a className="text-link" href={playtest}>Already played? Send feedback</a>
          </div>
          <p className="landing-feedback-note">
            Google Forms collects your email address when you send feedback.{" "}
            <Link className="text-link" href="/privacy">Privacy notice</Link>
          </p>
        </div>
        <div className="landing-download-art" data-motion-scene aria-hidden="true">
          <span className="treasure star" />
          <span className="treasure gem" />
          <svg viewBox="0 0 360 260" focusable="false"><BetaPhoneArt bob /></svg>
        </div>
      </div>
    </section>
  );
}

function Participation() {
  return (
    <div className="landing-participation">
      <div className="scene-break school-shore"><Shoreline /></div>
      <section id="host" tabIndex={-1} aria-labelledby="host-title">
        <div className="landing-shell landing-scene">
          <div className="landing-stage-copy">
            <h2 id="host-title">Host a beta <span>playtest</span></h2>
            <p>Invite Chainy and Cryptita Plays to guide students ages 12–17 through a playtest at your school or community group. Scan each student’s in-game QR code to collect their results.</p>
            <a className="button primary" href={hostForm}>Request a playtest</a>
          </div>
          <div className="participation-art" data-motion-scene><SchoolArt /></div>
        </div>
      </section>
      <div className="scene-break review-shore"><Shoreline /></div>
      <section id="validators" tabIndex={-1} aria-labelledby="validators-title">
        <div className="landing-shell landing-scene">
          <div className="landing-stage-copy">
            <h2 id="validators-title">Review Chainy’s <span>questions</span></h2>
            <p>Choose the subject you know best from Web3, blockchain, and AI. Check 50 questions for accuracy, clear wording, and the right level of difficulty for ages 12–17.</p>
            <a className="button primary" href={expertReview}>Start the expert review</a>
          </div>
          <div className="participation-art" data-motion-scene><ValidatorChecklist /></div>
        </div>
      </section>
    </div>
  );
}

function Thanks() {
  return (
    <section id="thanks" tabIndex={-1} className="thanks-celebration" aria-labelledby="thanks-title">
      <div className="thanks-celebration-copy">
        <h2 id="thanks-title">A thank-you <span>from Chainy</span></h2>
        <p>We may feature some beta testers and reviewers in the game as custom animal avatars.</p>
      </div>
      <div className="thanks-friends" aria-hidden="true">
        <span className="thanks-friend friend-fox" />
        <span className="thanks-friend friend-penguin" />
        <span className="thanks-friend friend-rabbit" />
        <span className="thanks-friend friend-turtle" />
        <span className="thanks-friend friend-panda" />
        <svg className="thanks-symbol symbol-star" viewBox="0 0 48 48"><path fill="#ffc928" d="m24 3 6.5 13.3 14.7 2.1-10.6 10.3 2.5 14.6L24 36.4l-13.1 6.9 2.5-14.6L2.8 18.4l14.7-2.1z" /></svg>
        <svg className="thanks-symbol symbol-heart" viewBox="0 0 48 48"><path fill="#f57891" d="M24 42 7 26C-3 16 11 2 24 15 37 2 51 16 41 26Z" /></svg>
        <svg className="thanks-symbol symbol-note" viewBox="0 0 48 48"><path fill="#8f72e8" d="M23 7v23.3a8 8 0 1 1-5-7.4V12l20-5v18.3a8 8 0 1 1-5-7.4V5z" /></svg>
        <svg className="thanks-symbol symbol-sparkle" viewBox="0 0 48 48"><path fill="#42b7ed" d="M24 2c2 13 5 18 20 22-15 4-18 9-20 22-3-13-6-18-20-22C18 20 21 15 24 2Z" /></svg>
        <svg className="thanks-symbol symbol-leaf" viewBox="0 0 48 48"><path fill="#54c889" d="M6 37C4 18 16 6 42 7c0 24-12 37-36 30Z" /><path d="M9 36 31 18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="homepage" id="top" tabIndex={-1}>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <SceneMotion />
        <IslandHero />
        <Problem />
        <div className="scene-break solution-shore"><Shoreline /></div>
        <Solution />
        <div className="scene-break demo-shore"><Shoreline /></div>
        <WorldsSection />
        <div className="scene-break beta-shore" aria-hidden="true">
          <div className="crossing">
            <Image src="/chainy/sailboat.png" className="crossing-boat" alt="" width={478} height={523} sizes="104px" />
          </div>
          <Shoreline />
          <Image src="/chainy/island.png" className="crossing-island" alt="" width={560} height={374} sizes="185px" />
        </div>
        <BetaSteps />
        <Participation />
        <div className="scene-break thanks-shore"><Shoreline /></div>
        <Thanks />
        <div className="scene-break island-shore"><Shoreline /></div>
        <FooterIsland />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
