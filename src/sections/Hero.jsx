import { GOOGLE_PLAY_URL } from '../../shared/site.cjs';

import { useHeroVideo } from '../hooks/useHeroVideo';

export default function Hero() {
  const { videoRef, playing } = useHeroVideo('/video/carvaan-hero-1120.mp4', '/video/carvaan-hero-720.mp4');
  return (
    <section className="hero" id="home">
      <picture className="hero__bg">
        <source media="(max-width: 760px)" srcSet="/img/hero-760.webp" />
        <source media="(max-width: 900px)" srcSet="/img/hero-900.webp" />
        <img src="/img/hero.webp" width="1500" height="841" alt="A motorcyclist riding a winding mountain road through autumn forest" fetchPriority="high" />
      </picture>
      <video className={playing ? "hero__video has-frame" : "hero__video"} id="heroVideo" ref={videoRef} muted loop playsInline preload="none" aria-hidden="true" />
      <div className="hero__shade"></div>
      <div className="wrap hero__in">
        <h1>CARVAAN</h1>
        <h2 className="hero__tagline grad">Beyond the Ride</h2>
        <p className="lead">Plan group rides, stay connected on the road and get help when you need it. Built for motorcycle touring in Pakistan.</p>
        <div className="hero__cta">
          <a className="store-badge" href={GOOGLE_PLAY_URL} aria-label="Find CARVAAN on Google Play">
            <img src="/img/google-play-mark.svg" width="26" height="30" alt="" />
            <span><small>GET IT ON</small><strong>Google Play</strong></span>
          </a>
        </div>
      </div>
    </section>
  );
}
