export default function Safety() {
  return (
    <section className="sec sec--alt safety" id="safety">
      <div className="wrap split">
        <div className="split__text reveal">
          <p className="eyebrow">Safety First</p>
          <h2>Your Journey Matters. Your Safety Matters More.</h2>
          <p className="sub">Riding in a group is better when everyone can reach each other. CARVAAN is being designed with safety-focused tools in mind.</p>
          <div className="grid grid--2 grid--tight">
            <div className="mini"><svg className="ic"><use href="#i-sos"/></svg><b>Emergency SOS support</b><span>Raise an alert when you need help.</span></div>
            <div className="mini"><svg className="ic"><use href="#i-pin"/></svg><b>Group location awareness</b><span>Know where your riders are on the map.</span></div>
            <div className="mini"><svg className="ic"><use href="#i-users"/></svg><b>Rider coordination</b><span>Keep everyone on the same page.</span></div>
            <div className="mini"><svg className="ic"><use href="#i-bell"/></svg><b>Emergency communication</b><span>Reach your group quickly in a crisis.</span></div>
          </div>
          <p className="note">CARVAAN is a support tool. It cannot prevent accidents and cannot guarantee that help will arrive. Features rely on your phone’s GPS, battery and internet connection. In an emergency, always contact your local emergency services.</p>
        </div>
        <div className="split__visual reveal">
          <div className="sos" aria-hidden="true">
            <span className="sos__ring sos__ring--1"></span><span className="sos__ring sos__ring--2"></span><span className="sos__ring sos__ring--3"></span>
            <span className="sos__btn"><svg className="ic"><use href="#i-shield"/></svg><b>SOS</b></span>
          </div>
          <p className="caption">Concept illustration.</p>
        </div>
      </div>
    </section>
  );
}
