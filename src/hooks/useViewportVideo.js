import { useEffect, useRef } from 'react';

export function shouldPlayVideo(motion) {
  const connection = navigator.connection;
  return !motion.matches && !connection?.saveData
    && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
}

export function useViewportVideo(threshold = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let visible = false;

    function syncPlayback() {
      if (visible && shouldPlayVideo(motion)) video.play().catch(() => {});
      else video.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      syncPlayback();
    }, { threshold });
    observer.observe(video);
    motion.addEventListener('change', syncPlayback);
    connection?.addEventListener('change', syncPlayback);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncPlayback);
      connection?.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, [threshold]);

  return ref;
}
