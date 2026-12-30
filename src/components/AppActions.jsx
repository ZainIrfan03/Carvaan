import { GOOGLE_PLAY_URL, NAV_LABELS, ROUTES } from '../../shared/site.cjs';

export default function AppActions({ waitlistHref = ROUTES.waitlist }) {
  return <div className="app-actions">
    <a className="btn btn--primary app-actions__waitlist" href={waitlistHref}>{NAV_LABELS.waitlist}</a>
    <a className="store-badge" href={GOOGLE_PLAY_URL} aria-label="Find CARVAAN on Google Play">
      <img src="/img/google-play-mark.svg" width="26" height="30" alt="" />
      <span><small>GET IT ON</small><strong>Google Play</strong></span>
    </a>
  </div>;
}
