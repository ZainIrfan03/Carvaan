import { ROUTES } from '../../shared/site.cjs';

export default function TermsPage() {
  return (
    <div className="page"><div className="wrap wrap--narrow">
    <h1>Terms &amp; Conditions</h1><p className="upd">Last updated: November 2026</p>
    <p>By using this website you agree to the following terms.</p>
    <h2>1. About this website</h2>
    <p>This website introduces the CARVAAN riding app and lets you join the waitlist for a launch email.</p>
    <h2>2. Contacting the team</h2>
    <p>Please provide accurate details when contacting the team so we can respond to your question.</p>
    <h2>3. Safety</h2>
    <p>CARVAAN is intended to support riders; it is not a substitute for safe riding, protective gear, or professional emergency services. We cannot guarantee that the app will prevent accidents or that emergency assistance will be received. In an emergency, contact your local emergency services.</p>
    <h2>4. Acceptable use</h2>
    <p>Do not misuse this website, attempt to disrupt it, or submit information that is false or belongs to someone else.</p>
    <h2>5. Intellectual property</h2>
    <p>The CARVAAN name, logo, text and design belong to the CARVAAN project team. Please do not copy or reuse them without permission.</p>
    <h2>6. Limitation of liability</h2>
    <p>This website is provided “as is”. To the extent allowed by law, the CARVAAN team is not liable for losses arising from use of this website.</p>
    <h2>7. Privacy</h2>
    <p>How we handle your information is described in our <a href={ROUTES.privacy}>Privacy Policy</a>.</p>
    <h2>8. Changes</h2>
    <p>We may update these terms from time to time. Continued use of the website means you accept the updated terms.</p></div></div>
  );
}
