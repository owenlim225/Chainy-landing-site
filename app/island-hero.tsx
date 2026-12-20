import Image from "next/image";
import "./island-hero.css";

export function Shoreline() {
  return (
    <div className="shoreline" aria-hidden="true">
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none">
        <path className="far-tide" d="M-160 56Q30 -9 278 43T771 48T1330 50T1680 10V155H-160Z" />
        <path className="near-tide" d="M-150 36Q20 105 300 60T840 60T1440 58L1650 25V155H-150Z" />
        <path className="shore-foam" d="M-180 84Q92 28 410 92T975 83T1620 80V155H-180Z" />
        <path className="shore-edge" d="M-180 125Q86 57 410 107T975 102T1620 100V155H-180Z" />
      </svg>
    </div>
  );
}

export function IslandHero() {
  return (
    <section className="landing-hero" data-landing-stage="hero" aria-labelledby="hero-title">
      <div className="sea-breeze" aria-hidden="true">
        <span className="sky-cloud cloud-near" /><span className="sky-cloud cloud-far" />
        <span className="sky-cloud cloud-low" />
        <span className="glint" /><span className="glint" />
      </div>
      <div className="landing-shell landing-hero-layout">
        <div className="landing-hero-copy">
          <h1 id="hero-title">
            Read it.{" "}
            <em>Now play it.
              <svg aria-hidden="true" viewBox="0 0 352 23" preserveAspectRatio="none">
                <path d="M1 22C15 2 283 -11 351 15C233 5 78 13 1 22Z" fill="currentColor" />
              </svg>
            </em>
          </h1>
          <p className="landing-lead">Chainy turns lessons from two books into minigames. Explore Web3, blockchain, and AI in an offline Android adventure for <span className="age-range">ages 12–17.</span></p>
          <a className="button primary" href="#beta">Join the Android beta</a>
        </div>
        <div className="explorer-scene">
          <span className="sun-disc" aria-hidden="true" />
          <span className="explorer-orbit" aria-hidden="true" />
          <Image className="leaping-chainy" src="/chainy/chainy-leap.png"
            alt="Chainy leaps into the air with a smile"
            width={1024} height={1024} sizes="(max-width: 760px) 85vw, (max-width: 1300px) 46vw, 600px" preload />
          <span className="treasure gem" aria-hidden="true" />
          <span className="treasure star" aria-hidden="true" />
          <span className="treasure bulb" aria-hidden="true" />
          <span className="glint" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-coast" aria-hidden="true">
        <Image src="/chainy/sailboat.png" alt="" width={478} height={523} sizes="96px" className="hero-boat" loading="eager" />
        <Shoreline />
        <Image src="/chainy/flowers.png" width={582} height={344} alt="" sizes="(max-width: 760px) 32vw, 19vw" className="flowers-left" loading="eager" />
        <Image src="/chainy/flowers.png" width={582} height={344} alt="" sizes="(max-width: 760px) 32vw, 19vw" className="flowers-right" loading="eager" />
      </div>
    </section>
  );
}
