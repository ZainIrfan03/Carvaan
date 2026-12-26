export default function About({ heading: Heading = 'h2' }) {
  return (
    <section className="sec sec--alt" id="about">
      <div className="wrap split">
        <div className="split__text reveal">
          <p className="eyebrow">Introducing CARVAAN</p>
          <Heading>Everything Your Ride Needs. In One Place.</Heading>
          <p className="sub">CARVAAN is a motorcycle riding and group-tour app for riders in Pakistan. It brings ride planning, navigation, communication, group coordination and safety support together, so you can spend less time organising and more time riding.</p>
          <ul className="ticks">
            <li><svg className="ic"><use href="#i-check"/></svg>Plan solo and group rides together</li>
            <li><svg className="ic"><use href="#i-check"/></svg>See routes and group locations on a map</li>
            <li><svg className="ic"><use href="#i-check"/></svg>Chat and coordinate in the same app</li>
            <li><svg className="ic"><use href="#i-check"/></svg>Send an SOS alert if you need help</li>
          </ul>
        </div>
        <div className="split__visual reveal">
          <div className="phone" role="img" aria-label="Concept preview of the CARVAAN app showing a group ride on a map">
            <div className="phone__notch"></div>
            <div className="phone__screen">
              <div className="ph-top"><span>Weekend Ride</span><span className="ph-chip">4 riders</span></div>
              <div className="ph-map">
                <svg viewBox="0 0 240 190" preserveAspectRatio="none" aria-hidden="true">
                  <path className="ph-road" d="M-10 160 C 40 150, 50 100, 100 110 S 170 60, 250 30"/>
                  <path className="ph-route" d="M-10 160 C 40 150, 50 100, 100 110 S 170 60, 250 30"/>
                </svg>
                <span className="dot dot--a"></span><span className="dot dot--b"></span><span className="dot dot--c"></span>
                <span className="flag"><svg className="ic"><use href="#i-flag"/></svg></span>
              </div>
              <div className="ph-card">
                <b>Next stop</b><span>Meeting point · 12 km</span>
                <div className="ph-bar"><i></i></div>
              </div>
              <div className="ph-row"><span className="ph-btn"><svg className="ic"><use href="#i-chat"/></svg></span><span className="ph-btn ph-btn--sos">SOS</span><span className="ph-btn"><svg className="ic"><use href="#i-pin"/></svg></span></div>
            </div>
          </div>
          <p className="caption">Concept preview — illustrative only, not the final design.</p>
        </div>
      </div>
    </section>
  );
}
