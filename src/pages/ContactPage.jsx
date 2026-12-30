import { BRAND } from '../../shared/site.cjs';
import AppActions from '../components/AppActions';
import ContactForm from '../components/ContactForm';
import SocialLinks from '../components/SocialLinks';

export default function ContactPage({ email, profiles }) {
  return <section className="contact-page">
    <div className="wrap contact-page__grid">
      <div className="contact-page__intro">
        <p className="eyebrow">Contact Us</p>
        <h1>Let's stay<br /><span className="grad">connected.</span></h1>
        <div className="contact-page__brand"><img src={BRAND.largeLogo} width="58" height="58" alt="" /><span>{BRAND.name}</span></div>
        <p className="contact-page__description">Questions about CARVAAN, your rides, or the app? Send us a message. We'd love to hear from the riders building this community with us.</p>
        <div className="contact-page__details"><h2>Email us</h2>{email ? <a href={'mailto:' + email}>{email}</a> : <p>Email address coming soon</p>}</div>
        <div className="contact-page__social"><h2>Find us on social media</h2><SocialLinks profiles={profiles} /></div>
        <AppActions />
      </div>
      <ContactForm />
    </div>
  </section>;
}
