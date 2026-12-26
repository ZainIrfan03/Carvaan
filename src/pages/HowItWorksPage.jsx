import { ridePaths } from '../../shared/pageGuides';
import { ROUTES } from '../../shared/site.cjs';

const guideArt = {
  organise: { image: 'guide-organiser.jpg', alt: 'A ride organiser tracing a route on a paper map at a roadside tea stop.', role: 'Ride organiser', change: 'Edit your route, stops, gear or partner list. Changing the route updates the distance and duration.' },
  join: { image: 'guide-rider.jpg', alt: 'A rider meeting the group beside a mountain bridge.', role: 'Group rider', change: 'If you can no longer make it, open the trip and cancel your participation.' },
};

function GuidePanel({ path }) {
  const art = guideArt[path.id];
  return (
    <section className="field-panel" id={path.id} aria-labelledby={path.id + '-title'}>
      <div className="field-instructions">
        <p className="eyebrow">{art.role}</p>
        <h2 id={path.id + '-title'}>{path.title}</h2>
        <ol>{path.steps.map(([title, text], index) => (
          <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
        ))}</ol>
        <details><summary>If plans change</summary><p>{art.change}</p></details>
      </div>
      <figure className="field-preview">
        <img src={path.id === 'organise' ? '/img/carvaan-phone-poster.webp' : '/img/carvaan-phone-group.webp'}
          width="624" height="1290" loading="lazy" alt={path.id === 'organise' ? 'New trip form in the CARVAAN app' : 'Rider markers on the group’s live trip map'} />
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
        <a className="field-action" href="#choose-guide">Choose your ride guide <span aria-hidden="true">↓</span></a>
      </header>
      <div className="field-body">
        <section id="choose-guide" className="field-choice">
          <h2>How are you riding?</h2>
          <nav aria-label="Pick your role">{ridePaths.map(path => (
            <a key={path.id} href={'#' + path.id} className={'field-choice__card field-choice__' + path.id}>
              <img src={'/img/' + guideArt[path.id].image} width="1536" height="1024" loading="lazy" alt={guideArt[path.id].alt} />
              <div><strong>{path.title}</strong><span>{path.intro}</span></div>
              <i aria-hidden="true">↘</i>
            </a>
          ))}</nav>
        </section>
        <details className="field-profile"><summary>First time here? Set up your rider profile</summary>
          <p>Register with your phone number and password and verify the one-time SMS code, or sign in with Google or Apple. Add your name, vehicle type, location and profile photo during onboarding.</p>
        </details>
        {ridePaths.map(path => <GuidePanel key={path.id} path={path} />)}
        <div className="field-links"><a href="#choose-guide">↑ Choose another guide</a><a href={ROUTES.features + '#on-the-road'}>Explore tools for the road →</a></div>
      </div>
    </div>
  );
}
