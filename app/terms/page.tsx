import Link from "next/link";
import { chainyContact } from "../site-footer";

export const metadata = { title: "Terms of use | Chainy", robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <main className="container policy-page">
      <Link href="/#footer">← Back to Chainy</Link>
      <h1>Terms of use</h1>
      <p><strong>Draft for review</strong></p>
      <p>These terms cover the Chainy website, Android beta, and participation forms run by Kamiyon Studio (the IT13 project team at the University of Perpetual Help System JONELTA).</p>

      <h2>Playing the beta</h2>
      <p>Chainy is an offline Android learning game for learners ages 12–17. Use the Google Drive link in the Android beta section to find the current build. Features may change as the team tests and improves the game. Lessons and examples are for learning. Never enter real wallet credentials or recovery phrases in a practice activity or feedback form.</p>

      <h2>Taking part</h2>
      <p>Student playtest participation is voluntary. You can stop at any time and submit feedback in English or Tagalog. Adult organizers can request a guided Web3 playtest. The Chainy team uses the request to follow up about a possible visit.</p>
      <p>Expert reviewers choose one subject per submission and review its 50 questions. Trying the Android beta before reviewing is optional. Reviewing draft questions does not imply endorsement. Acknowledgment in the research manuscript or game is optional.</p>

      <h2>External links and questions</h2>
      <p>Google Drive, Google Forms, and partner sites are subject to their own terms. For questions about Chainy or the beta, email <a href={`mailto:${chainyContact}`}>{chainyContact}</a>.</p>
      <Link href="/privacy">Read the privacy notice</Link>
    </main>
  );
}
