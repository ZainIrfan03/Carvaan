import previews from '../../shared/ridePreviews.cjs';
import RidePreview from '../components/RidePreview';
import { useScrollChapters } from '../hooks/useScrollChapters';

export default function RideShowcase() {
  const { trackRef, panelRef, selected, selectChapter } = useScrollChapters(previews.length);
  return (
    <section className="tour" id="features" aria-labelledby="tour-title">
      <div className="wrap">
        <h2 id="tour-title">From the meetup to the last stop.</h2>
        <div className="tour-track" ref={trackRef}>
          <div className="tour-layout" ref={panelRef}>
            <div className="tour-stops">
              {previews.map((feature, index) => (
                <button key={feature.id} type="button" className="tour-option" aria-label={feature.title}
                  aria-pressed={index === selected}
                  onClick={() => selectChapter(index)}>
                  <span className="tour-marker" aria-hidden="true">
                    <svg className="ic"><use href={'#i-' + feature.icon}/></svg>
                  </span>
                  <span className="tour-copy"><strong>{feature.title}</strong><span>{feature.description}</span></span>
                  <span className="tour-short">{feature.label}</span>
                </button>
              ))}
              <div className="tour-mobile-copy">
                {previews.map((feature, index) => (
                  <article key={feature.id} aria-hidden={index !== selected}>
                    <h3>{feature.title}</h3><p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <RidePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
