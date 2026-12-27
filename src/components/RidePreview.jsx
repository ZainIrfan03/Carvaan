import { useViewportVideo } from '../hooks/useViewportVideo';

export default function RidePreview() {
  const ref = useViewportVideo();

  return (
    <div className="tour-stage">
      <video ref={ref} id="ride-preview" className="tour-video" muted loop playsInline
        width="624" height="1290" loading="lazy" preload="none" poster="/img/carvaan-phone-poster.webp"
        aria-label="CARVAAN app walkthrough">
        <source src="/video/carvaan-phone-transparent.webm" type="video/webm" />
      </video>
    </div>
  );
}
