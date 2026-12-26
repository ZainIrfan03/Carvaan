export default function Features({ heading: Heading = 'h2' }) {
  return (
    <section className="sec" id="features">
      <div className="wrap">
        <header className="sec__head reveal">
          <p className="eyebrow">App Features</p>
          <Heading>Built Around How Riders Actually Ride</Heading>
          <p className="sub">Explore how to organise a group ride, coordinate stops and keep in touch on the road.</p>
        </header>
        <div className="grid grid--4">
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-users"/></svg></span><h3>Solo &amp; Group Rides</h3><p>Create a ride for yourself or your whole crew, invite friends and manage who’s joining.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-route"/></svg></span><h3>Smart Ride Planning</h3><p>Plan routes on the map and keep meeting points, stops and ride details together.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-signal"/></svg></span><h3>Live Rider Tracking</h3><p>See where your group is on the map so it’s easier to stay together. Needs GPS and internet.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-chat"/></svg></span><h3>Group Communication</h3><p>Chat with your riders in the same place you plan the ride, with no more app juggling.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-sos"/></svg></span><h3>SOS Emergency Assistance</h3><p>Send an emergency alert so your group knows you need help and where you are.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-ai"/></svg></span><h3>AI Ride Assistant</h3><p>Get ride ideas and suggestions for routes and stops while you plan.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-cloud"/></svg></span><h3>Weather-Aware Suggestions</h3><p>Plan with the weather in mind, with suggestions that take conditions into account.</p></article>
          <article className="card card--feat reveal"><span className="icon"><svg className="ic"><use href="#i-bike"/></svg></span><h3>Rider Community</h3><p>Meet other riders, discover rides and activities, and find people to ride with.</p></article>
        </div>
      </div>
    </section>
  );
}
