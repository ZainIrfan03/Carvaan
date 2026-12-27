import { useEffect, useRef, useState } from 'react';
import { ridePaths, rideQuestions } from '../../shared/pageGuides';
import { GOOGLE_PLAY_URL } from '../../shared/site.cjs';
import Faq from '../sections/Faq';
import ResponsiveImage from '../components/ResponsiveImage';

const guideArt = {
  organise: { image: 'guide-organiser', alt: 'A ride organiser tracing a route on a paper map at a roadside tea stop.', role: 'Ride organiser' },
  join: { image: 'guide-rider', alt: 'A rider meeting the group beside a mountain bridge.', role: 'Group rider' },
};

function GuidePanel({ path }) {
  const art = guideArt[path.id];
  const stepsRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const list = stepsRef.current;
    const steps = Array.from(list.children);
    let frame = 0;

    function update() {
      frame = 0;
      if (!list.getClientRects().length) return;
      const readingLine = window.innerHeight * 0.48;
      const index = Math.max(0, steps.findLastIndex(step => {
        const { top, height } = step.getBoundingClientRect();
        return top + height / 2 <= readingLine;
      }));
      setActiveStep(index);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  return (
    <section className="field-panel" id={path.id} aria-labelledby={path.id + '-title'}>
      <div className="field-instructions">
        <p className="eyebrow">{art.role}</p>
        <h2 id={path.id + '-title'}>{path.title}</h2>
        <ol ref={stepsRef}>{path.steps.map(([title, text], index) => (
          <li key={title} aria-current={index === activeStep ? 'step' : undefined}>
            <span aria-hidden="true">0{index + 1}</span>
            <div>
              <h3><button type="button" onClick={() => setActiveStep(index)}>{title}</button></h3>
              <p>{text}</p>
            </div>
          </li>
        ))}</ol>
      </div>
      <figure className="field-preview">
        <div className="field-preview__stage">
          <div className="field-preview__circle" aria-hidden="true" />
          <img src={path.id === 'organise' ? '/img/carvaan-phone-poster.webp' : '/img/carvaan-phone-group.webp'}
            width="624" height="1290" loading="lazy" alt={path.id === 'organise' ? 'New trip form in the CARVAAN app' : 'Rider markers on the group’s live trip map'} />
        </div>
        <figcaption>{path.id === 'organise' ? 'Inside the app · New trip' : 'After approval · Group ride map'}</figcaption>
      </figure>
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="ride-manual">
      <header className="manual-head field-cover">
        <p className="eyebrow">How it works</p>
        <h1>Your first ride<br />starts here.</h1>
        <p>Bring a route of your own or meet a group heading your way.</p>
        <a className="store-badge" href={GOOGLE_PLAY_URL} aria-label="Find CARVAAN on Google Play">
          <img src="/img/google-play-mark.svg" width="26" height="30" alt="" />
          <span><small>GET IT ON</small><strong>Google Play</strong></span>
        </a>
      </header>
      <div className="field-body">
        <section id="choose-guide" className="field-choice">
          <h2>How are you riding?</h2>
          <nav aria-label="Pick your role">{ridePaths.map(path => (
            <a key={path.id} href={'#' + path.id} className={'field-choice__card field-choice__' + path.id}>
              <ResponsiveImage name={guideArt[path.id].image} widths={[640, 1120]} sizes="(max-width: 700px) 90vw, 44vw"
                width="1536" height="1024" alt={guideArt[path.id].alt} />
              <div><strong>{path.title}</strong><span>{path.intro}</span></div>
              <i aria-hidden="true">↘</i>
            </a>
          ))}</nav>
        </section>
        {ridePaths.map(path => <GuidePanel key={path.id} path={path} />)}
      </div>
      <Faq id="ride-guide-faq" questions={rideQuestions} />
    </div>
  );
}
