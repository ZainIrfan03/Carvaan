export default function RideAssistant() {
  return (
    <section className="sec ai" id="ai">
      <div className="wrap split split--rev">
        <div className="split__visual reveal">
          <div className="ai__photo">
            <img src="/img/coast-road-800.webp" srcSet="/img/coast-road-800.webp 800w, /img/coast-road.webp 1500w" sizes="(max-width: 900px) 92vw, 560px" width="800" height="449" loading="lazy" alt="A winding coastal road above the sea" />
            <div className="chat" role="img" aria-label="Concept preview of the AI ride assistant">
              <div className="bubble bubble--me">Suggest a rest stop for a Sunday ride, and check the weather.</div>
              <div className="bubble bubble--ai"><svg className="ic"><use href="#i-ai"/></svg><span>Here are a few ideas for a midway stop. Weather looks clear in the morning, with a chance of rain later.</span></div>
            </div>
          </div>
          <p className="caption">Concept preview — illustrative only.</p>
        </div>
        <div className="split__text reveal">
          <p className="eyebrow">AI-Powered Riding Experience</p>
          <h2>A Helpful Assistant, Not an Autopilot</h2>
          <p className="sub">We’re exploring practical AI features that make planning easier. They’re designed to give suggestions you can accept or ignore. You stay in charge of the ride.</p>
          <ul className="list-icons">
            <li><svg className="ic"><use href="#i-ai"/></svg><div><b>Ride suggestions</b><span>Ideas for rides based on what you tell it you’d like to do.</span></div></li>
            <li><svg className="ic"><use href="#i-cloud"/></svg><div><b>Weather-aware recommendations</b><span>Route and stop suggestions that consider the forecast.</span></div></li>
            <li><svg className="ic"><use href="#i-pin"/></svg><div><b>Meeting points &amp; rest stops</b><span>Smart ideas for where to gather, refuel and rest.</span></div></li>
            <li><svg className="ic"><use href="#i-chat"/></svg><div><b>Everyday ride help</b><span>Quick, practical assistance while you plan.</span></div></li>
          </ul>
          <p className="note">AI suggestions may not always be accurate. Always check conditions and use your own judgement. Final AI features depend on technical feasibility and may change.</p>
        </div>
      </div>
    </section>
  );
}
