import { useEffect, useRef, useState } from 'react';
import { shouldPlayVideo } from './useViewportVideo';

export function useHeroVideo(desktop, mobile) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 760px)');
    const connection = navigator.connection;
    let cancelStart = () => {};

    function showFrame() {
      setPlaying(true);
    }

    function hideFrame() {
      setPlaying(false);
    }

    function startVideo() {
      if (!shouldPlayVideo(motion)) return;
      if (!video.getAttribute('src')) video.src = narrow.matches ? mobile : desktop;
      video.play().catch(hideFrame);
    }

    function scheduleStart() {
      cancelStart();
      if (!shouldPlayVideo(motion)) return;
      if (window.requestIdleCallback) {
        const idle = window.requestIdleCallback(startVideo, { timeout: 1500 });
        cancelStart = () => window.cancelIdleCallback(idle);
      } else {
        const timeout = window.setTimeout(startVideo, 180);
        cancelStart = () => window.clearTimeout(timeout);
      }
    }

    function updatePreference() {
      if (shouldPlayVideo(motion)) {
        if (document.readyState === 'complete') scheduleStart();
      } else {
        cancelStart();
        video.pause();
        if (video.getAttribute('src')) {
          video.removeAttribute('src');
          video.load();
        }
        hideFrame();
      }
    }

    video.addEventListener('playing', showFrame);
    video.addEventListener('error', hideFrame);
    motion.addEventListener('change', updatePreference);
    connection?.addEventListener('change', updatePreference);
    if (document.readyState === 'complete') scheduleStart();
    else window.addEventListener('load', scheduleStart, { once: true });

    return () => {
      cancelStart();
      window.removeEventListener('load', scheduleStart);
      video.removeEventListener('playing', showFrame);
      video.removeEventListener('error', hideFrame);
      motion.removeEventListener('change', updatePreference);
      connection?.removeEventListener('change', updatePreference);
      video.pause();
    };
  }, [desktop, mobile]);

  return { videoRef, playing };
}
