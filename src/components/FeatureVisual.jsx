import { useViewportVideo } from '../hooks/useViewportVideo';
import ResponsiveImage from './ResponsiveImage';

function GroupVisual() {
  return (
    <div className="feature-art__screens">
      <img src="/img/carvaan-phone-chat.webp" width="400" height="827" alt="" loading="lazy" decoding="async" />
      <img src="/img/carvaan-phone-group.webp" width="624" height="1290" alt="" loading="lazy" decoding="async" />
      <img src="/img/carvaan-phone-sos.webp" width="624" height="1290" alt="" loading="lazy" decoding="async" />
    </div>
  );
}

function FeatureClip({ width, height, poster, src, type }) {
  const videoRef = useViewportVideo(0.3);

  return (
    <video ref={videoRef} width={width} height={height} muted loop playsInline
      loading="lazy" preload="none" poster={poster} aria-hidden="true">
      <source src={src} type={type} />
    </video>
  );
}

function CommunityVisual() {
  return (
    <div className="feature-art__community">
      <ResponsiveImage name="carvaan-community" widths={[480, 960]} sizes="(max-width: 760px) 52vw, 26vw" width="1920" height="2100" alt="" />
      <FeatureClip width="624" height="1290" poster="/img/carvaan-community-poster.webp"
        src="/video/carvaan-community-white.mp4" type="video/mp4" />
    </div>
  );
}

function AssistantVisual() {
  return <ResponsiveImage className="feature-art__preview" name="carvaan-ai-web" widths={[640, 1120]} sizes="(max-width: 760px) 90vw, 43vw"
    width="1520" height="1240" alt="" />;
}

function SafetyVisual() {
  return (
    <div className="feature-art__safety">
      <ResponsiveImage name="carvaan-safety-web" widths={[480, 960]} sizes="(max-width: 760px) 56vw, 28vw" width="1520" height="1300" alt="" />
      <FeatureClip width="624" height="1290" poster="/img/carvaan-safety-mobile-400.webp"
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
