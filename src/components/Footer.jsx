import { BRAND, NAV_LABELS, ROUTES } from '../../shared/site.cjs';
import Brand from './Brand';

export default function Footer({ email, year }) {
  return <footer className="footer" id="contact">
    <div className="wrap footer__grid">
      <div className="footer__brand"><Brand /><p>{BRAND.description} Ride. Explore. Connect.</p></div>
      <nav aria-label="Footer">
        <h4>Explore</h4>
        <ul>
          {['about', 'features', 'how'].map(key => <li key={key}><a href={ROUTES[key]}>{NAV_LABELS[key]}</a></li>)}
          <li><a href={ROUTES.home + '#faq'}>FAQ</a></li>
          {['waitlist', 'download'].map(key => <li key={key}><a href={ROUTES[key]}>{NAV_LABELS[key]}</a></li>)}
        </ul>
      </nav>
      <div><h4>Contact</h4><p className="contact">{email ? <a href={'mailto:' + email}>{email}</a> : <a href={ROUTES.contact}>Contact Us</a>}</p></div>
      <nav aria-label="Legal"><h4>Legal</h4><ul>{['privacy', 'terms'].map(key => <li key={key}><a href={ROUTES[key]}>{NAV_LABELS[key]}</a></li>)}</ul></nav>
    </div>
    <div className="wrap footer__bar"><p>© <span id="year">{year}</span> {BRAND.name}. All rights reserved.</p></div>
  </footer>;
}
