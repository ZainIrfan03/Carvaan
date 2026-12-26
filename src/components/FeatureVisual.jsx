import { useEffect, useRef } from 'react';

function GroupVisual() {
  return (
    <div className="feature-art__screens">
      <img src="/img/carvaan-phone-chat.webp" width="400" height="827" alt="" loading="lazy" />
      <img src="/img/carvaan-phone-group.webp" width="624" height="1290" alt="" loading="lazy" />
      <img src="/img/carvaan-phone-sos.webp" width="624" height="1290" alt="" loading="lazy" />
    </div>
  );
}

function FeatureClip({ width, height, poster, src, type }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function updatePlayback() {
      if (visible && !motion.matches) video.play().catch(() => {});
      else video.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.3;
      updatePlayback();
    }, { threshold: 0.3 });
    observer.observe(video);
    motion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <video ref={videoRef} width={width} height={height} muted loop playsInline
      preload="none" poster={poster} aria-hidden="true">
      <source src={src} type={type} />
    </video>
  );
}

function CommunityVisual() {
  return (
    <div className="feature-art__community">
      <img src="/img/carvaan-community.png" width="1920" height="2100" alt="" loading="lazy" />
      <FeatureClip width="624" height="1290" poster="/img/carvaan-community-poster.webp"
        src="/video/carvaan-community-white.mp4" type="video/mp4" />
    </div>
  );
}

function AssistantVisual() {
  return <img className="feature-art__preview" src="/img/carvaan-ai-web.png"
    width="1520" height="1240" alt="" loading="lazy" />;
}

function SafetyVisual() {
  return (
    <div className="feature-art__safety">
      <img src="/img/carvaan-safety-web.png" width="1520" height="1300" alt="" loading="lazy" />
      <FeatureClip width="624" height="1290" poster="/img/carvaan-safety-mobile.png"
        src="/video/carvaan-safety-mobile.webm" type="video/webm" />
    </div>
  );
}

const visuals = {
  'on-the-road': GroupVisual,
  community: CommunityVisual,
  assistant: AssistantVisual,
  'ride-checks': SafetyVisual,
};

export default function FeatureVisual({ feature }) {
  const Visual = visuals[feature.id];
  return (
    <div className={'feature-story__media feature-art feature-art--' + feature.id}
      role="img" aria-label={feature.visualLabel}>
      <Visual />
    </div>
  );
}
