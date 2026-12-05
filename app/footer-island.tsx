import Image from "next/image";

export function FooterIsland() {
  return (
    <section className="footer-island" aria-labelledby="footer-island-title">
      <div className="footer-island-scene" data-motion-scene>
        <div className="footer-island-water" aria-hidden="true"><span /><span /><span /></div>
        <span className="footer-island-cloud cloud-left" aria-hidden="true" />
        <span className="footer-island-cloud cloud-right" aria-hidden="true" />
        <span className="footer-island-spark spark-left" aria-hidden="true">✦</span>
        <span className="footer-island-spark spark-right" aria-hidden="true">✦</span>
        <Image className="footer-island-art" src="/chainy/footer-island-cryptita.png" alt="Chainy and Cryptita sit cross-legged on a grassy island and smile" width={1774} height={887} sizes="(max-width: 700px) 100vw, min(70vw, 1000px)" />
        <div className="footer-island-heading">
          <h2 id="footer-island-title">Explore big ideas with <Image className="footer-chainy" src="/chainy/logo.png" alt="Chainy" width={162} height={54} /></h2>
          <p>Try a lesson, tackle a challenge, and see what you’ve learned.</p>
          <a className="button primary" href="#beta">Join the Android beta</a>
        </div>
        <span className="footer-island-symbol symbol-book" aria-hidden="true" />
        <span className="footer-island-symbol symbol-bulb" aria-hidden="true" />
        <span className="footer-island-symbol symbol-star" aria-hidden="true" />
        <span className="footer-island-symbol symbol-gem" aria-hidden="true" />
      </div>
    </section>
  );
}
