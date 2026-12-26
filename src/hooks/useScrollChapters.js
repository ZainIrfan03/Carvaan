import { useEffect, useRef, useState } from 'react';

export function useScrollChapters(count) {
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const [selected, setSelected] = useState(0);
  const geometry = useRef({ top: 0, step: 1 });

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    let frame = 0;

    function syncSelection() {
      frame = 0;
      const { top, step } = geometry.current;
      const distance = top - track.getBoundingClientRect().top;
      const progress = distance / step;
      setSelected(previous => {
        // A small margin keeps trackpad jitter from toggling the scene at a boundary.
        if (Math.abs(progress - previous) < 0.56) return previous;
        return Math.max(0, Math.min(count - 1, Math.round(progress)));
      });
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(syncSelection);
    }
    function measure() {
      const headerHeight = parseFloat(getComputedStyle(track).getPropertyValue('--nav-h'));
      const top = Math.min(headerHeight + 12, window.innerHeight - panel.offsetHeight - 16);
      const step = (track.offsetHeight - panel.offsetHeight) / (count - 1);
      geometry.current = { top, step: Math.max(1, step) };
      panel.style.top = top + 'px';
      syncSelection();
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(panel);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, [count]);

  function selectChapter(index) {
    const { top, step } = geometry.current;
    const start = window.scrollY + trackRef.current.getBoundingClientRect().top - top;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: start + index * step, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  return { trackRef, panelRef, selected, selectChapter };
}
