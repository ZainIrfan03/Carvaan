import { useEffect, useRef } from 'react';

export default function RidePreview() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function syncPlayback() {
      if (visible && !motion.matches) video.play().catch(() => {});
      else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    motion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <div className="tour-stage">
      <video ref={ref} id="ride-preview" className="tour-video" muted loop playsInline
        width="624" height="1290" preload="none" poster="/img/carvaan-phone-poster.webp"
        aria-label="CARVAAN app walkthrough">
        <source src="/video/carvaan-phone-transparent.webm" type="video/webm" />
      </video>
    </div>
  );
}
