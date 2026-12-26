export default function Community() {
  return (
    <section className="sec" id="community">
      <div className="wrap">
        <header className="sec__head reveal">
          <p className="eyebrow">Community</p>
          <h2>Built for Riders. Inspired by Every Journey.</h2>
          <p className="sub">CARVAAN started with conversations with experienced riders, and we want to keep building it with the people who’ll use it.</p>
        </header>
        <div className="grid grid--3">
          <article className="card reveal"><span className="icon"><svg className="ic"><use href="#i-chat"/></svg></span><h3>Shaped by rider interviews</h3><p>Early interviews with experienced riders highlighted planning, group coordination and safety as the biggest pain points.</p></article>
          <article className="card reveal"><span className="icon"><svg className="ic"><use href="#i-users"/></svg></span><h3>Ride with your group</h3><p>Agree on a meeting point in the ride chat before heading out.</p></article>
          <article className="card reveal"><span className="icon"><svg className="ic"><use href="#i-flag"/></svg></span><h3>Help shape the roadmap</h3><p>Tell us about your last ride through the contact page. Where did your group need more support?</p></article>
        </div>
        <div className="asked reveal">
          <p className="asked__t">Things riders asked us for</p>
          <ul className="tags">
            <li><svg className="ic"><use href="#i-signal"/></svg>Live tracking of riders</li>
            <li><svg className="ic"><use href="#i-sos"/></svg>Emergency services</li>
            <li><svg className="ic"><use href="#i-cloud"/></svg>Weather information</li>
            <li><svg className="ic"><use href="#i-fuel"/></svg>Fuel &amp; repair locations</li>
            <li><svg className="ic"><use href="#i-flag"/></svg>Ride itineraries</li>
            <li><svg className="ic"><use href="#i-bookmark"/></svg>Saved routes</li>
            <li><svg className="ic"><use href="#i-users"/></svg>Community coordination</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
