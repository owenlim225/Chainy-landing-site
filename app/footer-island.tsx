import Image from "next/image";

export function FooterIsland() {
  return (
    <section className="footer-island" aria-labelledby="footer-island-title">
      <h2 id="footer-island-title">Explore big ideas with Chainy</h2>
      <p>Little quests. A world of discovery.</p>
      <a className="button primary" href="#beta">Join the Android beta</a>
      <div className="footer-island-scene">
        <div className="footer-island-water" aria-hidden="true"><span /><span /><span /></div>
        <span className="footer-island-cloud cloud-left" aria-hidden="true" />
        <span className="footer-island-cloud cloud-right" aria-hidden="true" />
        <span className="footer-island-spark spark-left" aria-hidden="true">✦</span>
        <span className="footer-island-spark spark-right" aria-hidden="true">✦</span>
        <Image className="footer-island-art" src="/chainy/footer-island-giggle.png" alt="Chainy and Cryptita sit cross-legged on a grassy island and smile" width={1800} height={900} sizes="(max-width: 700px) 100vw, min(70vw, 1000px)" />
        <Image className="footer-island-logo" src="/chainy/logo.png" alt="" width={324} height={108} sizes="(max-width: 700px) 52vw, min(32vw, 490px)" />
        <span className="footer-island-symbol symbol-book" aria-hidden="true" />
        <span className="footer-island-symbol symbol-bulb" aria-hidden="true" />
        <span className="footer-island-symbol symbol-star" aria-hidden="true" />
        <span className="footer-island-symbol symbol-gem" aria-hidden="true" />
      </div>
    </section>
  );
}
