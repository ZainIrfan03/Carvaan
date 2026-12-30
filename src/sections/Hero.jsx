import AppActions from '../components/AppActions';
import { useHeroVideo } from '../hooks/useHeroVideo';

export default function Hero() {
  const { videoRef, playing } = useHeroVideo('/video/carvaan-home-touring-1280.mp4', '/video/carvaan-home-touring-900.mp4');
  return (
    <section className="hero" id="home">
      <picture className="hero__bg">
        <source media="(max-width: 900px)" srcSet="/img/carvaan-home-touring-900.webp" />
        <img src="/img/carvaan-home-touring-1280.webp" width="1280" height="720" alt="" fetchPriority="high" />
      </picture>
      <video className={playing ? "hero__video has-frame" : "hero__video"} id="heroVideo" ref={videoRef} muted loop playsInline preload="none" aria-hidden="true" />
      <div className="hero__shade"></div>
      <div className="wrap hero__in">
        <h1>CARVAAN</h1>
        <h2 className="hero__tagline grad">Beyond the Ride</h2>
        <p className="lead">Plan group rides, stay connected on the road and get help when you need it. Built for motorcycle touring in Pakistan.</p>
        <AppActions />
      </div>
    </section>
  );
}
