export default function HowItWorks({ heading: Heading = 'h2' }) {
  return (
    <section className="sec sec--alt" id="how">
      <div className="wrap">
        <header className="sec__head reveal">
          <p className="eyebrow">How CARVAAN Works</p>
          <Heading>From Idea to Ride in Four Steps</Heading>
          <p className="sub">This is the journey we’re designing for.</p>
        </header>
        <ol className="steps">
          <li className="step reveal"><span className="step__n">01</span><h3>Create Your Ride</h3><p>Plan your motorcycle journey.</p></li>
          <li className="step reveal"><span className="step__n">02</span><h3>Invite Your Friends</h3><p>Create a group and invite other riders.</p></li>
          <li className="step reveal"><span className="step__n">03</span><h3>Ride Together</h3><p>Coordinate your group and stay connected.</p></li>
          <li className="step reveal"><span className="step__n">04</span><h3>Enjoy a Smarter Journey</h3><p>Access ride information and proposed assistance features.</p></li>
        </ol>
      </div>
    </section>
  );
}
