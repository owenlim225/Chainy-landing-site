import Image from "next/image";
import { Shoreline } from "./island-hero";

export function FooterIsland() {
  return (
    <section className="footer-island" id="adventure" aria-labelledby="footer-island-title">
      <div className="footer-island-heading">
        <h2 id="footer-island-title">
          Start your quest with{" "}
          <Image className="footer-chainy" src="/chainy/logo.png" alt="Chainy" width={162} height={54} sizes="240px" />
        </h2>
        <p>Try your first island challenge and tell us how it went.</p>
        <a className="button primary" href="#beta">Join the Android beta</a>
      </div>
      <div className="footer-island-scene">
        <span className="sky-cloud cloud-left" aria-hidden="true" />
        <span className="sky-cloud cloud-right" aria-hidden="true" />
        <span className="treasure star" aria-hidden="true" />
        <span className="treasure gem" aria-hidden="true" />
        <Image className="footer-island-art" src="/chainy/footer-island-cryptita.png"
          alt="Chainy and Cryptita sit together on a grassy island"
          width={1774} height={887} sizes="(max-width: 760px) 100vw, min(60vw, 840px)" />
        <div className="island-water" aria-hidden="true">
          <Shoreline />
          <Image className="farewell-boat" src="/chainy/sailboat.png" width={478} height={523} alt="" sizes="140px" />
          <Image className="farewell-isle" src="/chainy/island.png" width={560} height={374} alt="" sizes="240px" />
        </div>
      </div>
      <div className="water-edge"><Shoreline /></div>
    </section>
  );
}
