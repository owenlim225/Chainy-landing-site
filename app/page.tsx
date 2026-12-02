import Image from "next/image";

const apk = "https://drive.google.com/drive/folders/1mlBSODqiGVck9tzz4bkKqnP7wGJxPH1Y?usp=sharing";
const playtest = "https://forms.gle/sfaHHR5cVzp5dgtx9";
const expertReview = "https://forms.gle/ZkNBuTKJkmGJHpCz5";

const worlds = [
  { name: "Web3", icon: "web3", description: "Explore wallets, digital assets, and how to spot suspicious messages." },
  { name: "Blockchain", icon: "blockchain", description: "Discover how blocks connect and how networks check shared records." },
  { name: "AI", icon: "ai", description: "See how AI learns from examples and practice checking what it gets wrong." },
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
            <a href="#worlds">Explore the worlds</a>
            <a href="#validators">For validators</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" /> Android adventure</p>
            <h1 id="hero-title">Big tech.<br /><em>Little quests.</em></h1>
            <p className="intro">Explore Web3, Blockchain, and AI in Chainy, an offline learning game for ages 12–17.</p>
            <a className="button primary" href="#beta">Join the Android beta <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art">
            <Image src="/chainy/explorer.png" alt="Chainy’s blue-haired Explorer waving beside a tiny purple bridge" width={1024} height={1024} sizes="(max-width: 700px) 88vw, 520px" preload />
          </div>
        </section>

        <section className="world-section" id="worlds" aria-labelledby="worlds-title">
          <div className="container">
            <h2 id="worlds-title">Three worlds to explore</h2>
            <ul className="world-grid">
              {worlds.map((world) => (
                <li className={`world ${world.icon}`} key={world.icon}>
                  <Image src={`/chainy/${world.icon}.png`} alt="" width={72} height={72} />
                  <h3>{world.name}</h3>
                  <p>{world.description}</p>
                </li>
              ))}
            </ul>
            <div className="game-preview">
              <Image src="/chainy/gameplay.webp" alt="Chainy gameplay showing the Explorer crossing a bridge on a colorful island" width={1440} height={666} sizes="(max-width: 700px) 90vw, 560px" />
              <div>
                <h2>Learn by playing</h2>
                <p>Meet robot guides, collect new terms in your encyclopedia, and put them into practice in minigames and bridge quizzes.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="container participation">
          <section className="action-card beta" id="beta" aria-labelledby="beta-title">
            <h2 id="beta-title">Join the Android beta</h2>
            <p>Download Chainy, play the Web3 world, then tell us what worked and where you got stuck. You can send feedback in English or Tagalog.</p>
            <div className="actions">
              <a className="button primary" href={apk}>Download the APK <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={playtest}>Send playtest feedback <span aria-hidden="true">↗</span></a>
            </div>
          </section>
          <section className="action-card validators" id="validators" aria-labelledby="validators-title">
            <h2 id="validators-title">Become a validator</h2>
            <p>Are you an educator or a professional in Web3, Blockchain, or AI? Choose one subject and review 50 questions for accuracy, clarity, and difficulty.</p>
            <div className="actions">
              <a className="button secondary" href={expertReview}>Start the expert review <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </div>
      </main>

      <footer className="container site-footer">
        <a href="#top">Chainy</a>
        <p>Built by IT13 at the University of Perpetual Help System JONELTA.</p>
      </footer>
    </div>
  );
}
