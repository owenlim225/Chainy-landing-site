import Link from "next/link";
import "./site-footer.css";

export const chainyContact = "limosnerosherwin@gmail.com";

const iconPaths = {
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
            <a href="#story-title">The books</a>
            <a href="#worlds">Game worlds</a>
            <a href="#beta">Android beta</a>
            <a href="#host">Host a playtest</a>
            <a href="#validators">Expert review</a>
          </section>
          <section className="footer-about">
            <h2>About us</h2>
            <a href="https://kamiyonstudio.com/">Kamiyon Studio</a>
            <a href="https://cryptitaplays.com/">Cryptita Plays</a>
          </section>
          <section className="footer-policy">
            <h2>Privacy &amp; terms</h2>
            <Link href="/privacy">Privacy notice</Link>
            <Link href="/terms">Terms of use</Link>
          </section>
          <section className="footer-connect">
            <h2>Connect</h2>
            <a href={`mailto:${chainyContact}`}>Contact Chainy</a>
            <a href="mailto:cryptitaplays@gmail.com">Email Cryptita Plays</a>
            <div className="footer-socials" role="group" aria-label="Kamiyon Studio">
              <span>Kamiyon Studio</span>
              <a href="https://www.facebook.com/KamiyonStudio" aria-label="Kamiyon Studio on Facebook" title="Facebook"><FooterIcon name="facebook" /></a>
              <a href="https://www.youtube.com/@KamiyonStudio" aria-label="Kamiyon Studio on YouTube" title="YouTube"><FooterIcon name="youtube" /></a>
              <a href="https://x.com/KamiyonStudio" aria-label="Kamiyon Studio on X" title="X"><FooterIcon name="x" /></a>
            </div>
            <div className="footer-socials" role="group" aria-label="Cryptita Plays">
              <span>Cryptita Plays</span>
              <a href="https://www.facebook.com/cryptitaplays" aria-label="Cryptita Plays on Facebook" title="Facebook"><FooterIcon name="facebook" /></a>
              <a href="https://x.com/cryptitaplays" aria-label="Cryptita Plays on X" title="X"><FooterIcon name="x" /></a>
              <a href="https://linktr.ee/cryptitaplays" aria-label="More Cryptita Plays socials" title="More socials"><FooterIcon name="links" /></a>
            </div>
          </section>
        </nav>
        <div className="footer-credit">
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
