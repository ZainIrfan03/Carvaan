import AppActions from '../components/AppActions';
import WaitlistForm from '../components/WaitlistForm';

export default function WaitlistPage() {
  return <section className="waitlist-page" aria-labelledby="waitlist-title">
    <div className="wrap waitlist-page__grid">
      <div className="waitlist-page__intro">
        <p className="eyebrow">CARVAAN Waitlist</p>
        <h1 id="waitlist-title">Your next ride starts here.</h1>
        <p>Join the CARVAAN waitlist to get an email when the app goes live. Tell us a bit about how you ride and which features matter to you.</p>
        <AppActions waitlistHref="#waitlist-form" />
      </div>
      <WaitlistForm />
    </div>
  </section>;
}
