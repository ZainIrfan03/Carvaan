import { GOOGLE_PLAY_URL } from '../../shared/site.cjs';

export default function DownloadBanner() {
  return (
    <section className="ride-download" aria-labelledby="ride-download-title">
      <div className="ride-download__copy">
        <h2 id="ride-download-title">Take CARVAAN on<br />your next group ride.</h2>
        <p>Set the meeting point. Find your crew on the road.</p>
        <a className="store-badge" href={GOOGLE_PLAY_URL} aria-label="Find CARVAAN on Google Play">
          <img src="/img/google-play-mark.svg" width="26" height="30" alt="" />
          <span><small>GET IT ON</small><strong>Google Play</strong></span>
        </a>
        <ul><li>Live group tracking</li><li>Ride SOS alerts</li></ul>
      </div>
      <div className="ride-download__phones">
        <img src="/img/carvaan-phone-poster.webp" width="624" height="1290" loading="lazy" alt="Planning a group trip in CARVAAN" />
        <img src="/img/carvaan-phone-group.webp" width="624" height="1290" loading="lazy" alt="Group riders on the CARVAAN live map" />
      </div>
    </section>
  );
}
