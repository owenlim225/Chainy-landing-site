import Link from "next/link";
import "./site-footer.css";

export const chainyContact = "limosnerosherwin@gmail.com";

const iconPaths = {
  arrow: "M12 19V5m-6 6 6-6 6 6",
  book: "M12 6v14m0-14C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-6-4-2 6-6 2 2-6 6-2Z",
  phone: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 15h2",
  group: "M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-5-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3-3a3 3 0 0 1 0 6",
  check: "M8 12l3 3 5-6m-4 13s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10-10a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z",
  mail: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 3 9 6 9-6",
  lock: "M6 10h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Zm2 0V7a4 4 0 0 1 8 0v3m-4 4v2",
  file: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8m-8 4h6",
  links: "M10 14l4-4m-6 6-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m5-1 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0",
};

const brandPaths = {
  facebook: "M14 22v-9h3l.5-4H14V7c0-1 .3-2 2-2h2V2.2c-.6-.1-1.8-.2-3-.2-3 0-5 1.8-5 5v2H7v4h3v9z",
  youtube: "M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15V9l5 3-5 3Z",
  x: "M17.3 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.3L5 21H2l7.3-8.5L1.7 3h6.5l4.4 5.8L17.3 3Zm-1.1 16h1.7L7.3 4.9H5.4L16.2 19Z",
};

type FooterIconName = keyof typeof iconPaths | keyof typeof brandPaths;

function FooterIcon({ name }: { name: FooterIconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {name in brandPaths ? (
        <path fill="currentColor" d={brandPaths[name as keyof typeof brandPaths]} />
      ) : (
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d={iconPaths[name as keyof typeof iconPaths]} />
      )}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="chainy-footer" id="footer">
      <div className="container">
        <nav className="footer-links" aria-label="Footer navigation">
          <section className="footer-explore">
            <h2>Explore</h2>
            <a href="#story-title"><FooterIcon name="book" />Reading</a>
            <a href="#worlds"><FooterIcon name="compass" />Game worlds</a>
            <a href="#beta"><FooterIcon name="phone" />Android beta</a>
            <a href="#host"><FooterIcon name="group" />Host playtest</a>
            <a href="#validators"><FooterIcon name="check" />Validators</a>
          </section>
          <section className="footer-about">
            <h2>About us</h2>
            <a href="https://www.kamiyonstudio.com/"><FooterIcon name="globe" />Kamiyon Studio</a>
            <a href="https://cryptitaplays.com/"><FooterIcon name="globe" />Cryptita Plays</a>
          </section>
          <section className="footer-policy">
            <h2>Privacy &amp; terms</h2>
            <Link href="/privacy"><FooterIcon name="lock" />Privacy notice</Link>
            <Link href="/terms"><FooterIcon name="file" />Terms of use</Link>
          </section>
          <section className="footer-connect">
            <h2>Connect</h2>
            <a href={`mailto:${chainyContact}`}><FooterIcon name="mail" />Contact Chainy</a>
            <a href="mailto:cryptitaplays@gmail.com"><FooterIcon name="mail" />Email Cryptita Plays</a>
            <div className="footer-socials" role="group" aria-label="Kamiyon Studio">
              <span>Kamiyon Studio</span>
              <div>
                <a href="https://www.facebook.com/KamiyonStudio" aria-label="Kamiyon Studio on Facebook" title="Facebook"><FooterIcon name="facebook" /></a>
                <a href="https://www.youtube.com/@KamiyonStudio" aria-label="Kamiyon Studio on YouTube" title="YouTube"><FooterIcon name="youtube" /></a>
                <a href="https://x.com/KamiyonStudio" aria-label="Kamiyon Studio on X" title="X"><FooterIcon name="x" /></a>
              </div>
            </div>
            <div className="footer-socials" role="group" aria-label="Cryptita Plays">
              <span>Cryptita Plays</span>
              <div>
                <a href="https://www.facebook.com/cryptitaplays" aria-label="Cryptita Plays on Facebook" title="Facebook"><FooterIcon name="facebook" /></a>
                <a href="https://x.com/cryptitaplays" aria-label="Cryptita Plays on X" title="X"><FooterIcon name="x" /></a>
                <a href="https://linktr.ee/cryptitaplays" aria-label="More Cryptita Plays socials" title="More socials"><FooterIcon name="links" /></a>
              </div>
            </div>
          </section>
        </nav>
        <div className="footer-credit">
          <p>All rights reserved.</p>
          <a className="footer-up" href="#top" aria-label="Back to top" title="Back to top"><FooterIcon name="arrow" /></a>
        </div>
      </div>
    </footer>
  );
}
