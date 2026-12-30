import { featureGroups } from '../../shared/featureGroups';
import FeatureVisual from '../components/FeatureVisual';
import { useHeroVideo } from '../hooks/useHeroVideo';
import AppActions from '../components/AppActions';

export default function FeaturesPage() {
  const { videoRef, playing } = useHeroVideo('/video/carvaan-features-hero-1120.mp4', '/video/carvaan-features-hero-720.mp4');
  return (
    <div className="feature-guide">
      <header className="feature-cover">
        <picture className="feature-cover__poster">
          <source media="(max-width: 760px)" srcSet="/img/carvaan-features-hero-760.webp" />
          <img src="/img/carvaan-features-hero.webp" width="1280" height="720" alt="" fetchPriority="high" />
        </picture>
        <video ref={videoRef} className={'feature-cover__video' + (playing ? ' is-playing' : '')}
          muted playsInline loop preload="none" aria-hidden="true" />
        <div className="feature-cover__copy">
          <p className="eyebrow">CARVAAN Features</p>
          <h1>Plan the route.<br />Ride together.</h1>
          <p>From choosing a chai stop to finding your group on the map, explore the tools for motorcycle touring in Pakistan.</p>
          <AppActions />
        </div>
      </header>
      <div className="feature-stories">
        {featureGroups.map(feature => (
          <section className="feature-story" id={feature.id} key={feature.id} aria-labelledby={feature.id + '-title'}>
            <FeatureVisual feature={feature} />
            <div className="feature-story__copy">
              <p className="eyebrow">{feature.label}</p>
              <h2 id={feature.id + '-title'}>{feature.title}</h2>
              <p>{feature.description}</p>
              {feature.detail && <p>{feature.detail}</p>}
              {feature.example && <blockquote>{feature.example}</blockquote>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
