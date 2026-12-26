import { GOOGLE_PLAY_URL } from '../../shared/site.cjs';

export default function DownloadPage() {
  return <section className="sec">
    <div className="wrap wrap--narrow">
      <h1>Download CARVAAN</h1>
      <p className="sub">Open Google Play on your Android phone and search for CARVAAN to install the riding app.</p>
      <a className="btn btn--primary" href={GOOGLE_PLAY_URL}>Find CARVAAN on Google Play</a>
    </div>
  </section>;
}
