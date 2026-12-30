import AppActions from '../components/AppActions';

export default function DownloadPage() {
  return <section className="sec download-page">
    <div className="wrap wrap--narrow">
      <h1>Download CARVAAN</h1>
      <p className="sub">Join the waitlist for a launch email, or check Google Play for availability on Android.</p>
      <AppActions />
    </div>
  </section>;
}
