import { platformNotes } from '../../shared/pageGuides';
import { ROUTES } from '../../shared/site.cjs';

export default function AboutPage() {
  return (
    <div className="carvaan-story">
      <header className="story-cover"><div>
        <p className="eyebrow">About us</p>
        <h1>It started with riders in Pakistan.</h1>
        <p>CARVAAN grew out of conversations with motorcyclists about what happens between choosing a destination and getting the whole group home.</p>
      </div></header>
      <section className="story-origin">
        <h2>What riders told us</h2>
        <div><p>A route looks straightforward on a map. From the saddle, the questions are more personal. Has the last rider arrived? Does everyone know the next stop? Who would notice if someone needed help?</p>
        <p>Early interviews with experienced riders brought planning, coordination and safety into focus. Touring in the north of Pakistan, where a group can lose its connection along the way, gave those concerns particular weight.</p></div>
      </section>
      <section className="story-platform" id="platform">
        <h2>Behind the project</h2>
        <p>The rider app, the operations dashboard and the services behind them each have a different job.</p>
        <div>{platformNotes.map(([title, description]) => <details key={title}><summary>{title}</summary><p>{description}</p></details>)}</div>
      </section>
      <aside className="story-contact"><p>Which part of touring in Pakistan do you wish more people understood?</p><a href={ROUTES.contact}>Tell the CARVAAN team →</a></aside>
    </div>
  );
}
