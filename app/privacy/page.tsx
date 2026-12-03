import Link from "next/link";
import { chainyContact } from "../site-footer";

export const metadata = { title: "Privacy notice | Chainy", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <main className="container policy-page">
      <Link href="/#footer">← Back to Chainy</Link>
      <h1>Privacy notice</h1>
      <p><strong>Draft for review</strong></p>
      <p>This notice covers the Chainy website, Android beta, and participation forms. Kamiyon Studio (the IT13 project team at the University of Perpetual Help System JONELTA) runs the Chainy project.</p>

      <h2>Website and Android beta</h2>
      <p>The landing page directs you to Google Drive for the Android build and to Google Forms for participation. Chainy is designed for offline play and stores game progress on your Android device.</p>

      <h2>Student playtest</h2>
      <p>Google Forms automatically collects your email address. The form asks about your prior Web3 experience, how the game worked on your phone, and what you would change. Questions about your name, school, grade level, and age are optional. The Chainy team uses your answers to improve the game and groups responses when reporting results.</p>
      <p>Taking part is voluntary. You can stop at any time and answer in English or Tagalog. If you are under 18, talk with a parent or guardian before sharing personal information. Keep extra contact details, passwords, and wallet recovery phrases out of your answers.</p>

      <h2>Host requests</h2>
      <p>The host form is for adult organizers. The Chainy team uses your reply email, organization, and event details to follow up and coordinate a possible visit. Leave student names and contact details out of your response.</p>

      <h2>Expert review</h2>
      <p>The review form asks for your name, organization, role, LinkedIn profile if available, and feedback to document the review. Your feedback helps the team improve the assessment questions. You can separately choose whether to allow acknowledgment in the research manuscript or in the game.</p>

      <h2>External services</h2>
      <p>Google hosts the forms and the download folder. Google explains how it handles information in its <a href="https://policies.google.com/privacy">privacy policy</a>. Partner sites and social platforms have their own privacy policies.</p>

      <h2>Questions and requests</h2>
      <p>Email <a href={`mailto:${chainyContact}`}>{chainyContact}</a> for privacy questions or corrections. You can also use this address to request deletion of personal information you included in student feedback or to withdraw consent for the expert review. Tell us which form your request concerns so the team can locate your response.</p>
      <Link href="/terms">Read the terms of use</Link>
    </main>
  );
}
