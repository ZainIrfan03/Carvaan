import { useEffect, useRef, useState } from 'react';

export function useHeroVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const showVideo = () => setPlaying(true);
    function syncPlayback() {
      if (preference.matches) {
        video.pause();
        setPlaying(false);
      } else {
        video.muted = true;
        video.play().catch(() => setPlaying(false));
      }
    }

    video.addEventListener('playing', showVideo);
    preference.addEventListener('change', syncPlayback);
    syncPlayback();
    return () => {
      video.removeEventListener('playing', showVideo);
      preference.removeEventListener('change', syncPlayback);
    };
  }, []);

  return { videoRef, playing };
}
