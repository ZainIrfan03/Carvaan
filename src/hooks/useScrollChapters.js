import { useEffect, useRef, useState } from 'react';

export function useScrollChapters(count) {
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    let frame = 0;
    let previousZone;
    let stickyTop;
    let travel;

    function syncSelection() {
      frame = 0;
      const distance = stickyTop - track.getBoundingClientRect().top;
      const zone = Math.max(-1, Math.min(count, Math.floor(distance / travel * count)));
      // A click stays selected until scrolling crosses another chapter boundary.
      if (zone !== previousZone) {
        previousZone = zone;
        setSelected(Math.max(0, Math.min(count - 1, zone)));
      }
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(syncSelection);
    }
    function measure() {
      stickyTop = parseFloat(getComputedStyle(panel).top);
      travel = Math.max(1, track.offsetHeight - panel.offsetHeight);
      onScroll();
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

  return { trackRef, panelRef, selected, selectChapter: setSelected };
}
