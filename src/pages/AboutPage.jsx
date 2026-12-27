import { GOOGLE_PLAY_URL } from '../../shared/site.cjs';
import ResponsiveImage from '../components/ResponsiveImage';

export default function AboutPage() {
  return (
    <div className="carvaan-story">
      <header className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow">About CARVAAN</p>
          <h1>Built for the people you ride with.</h1>
          <p>Inspired by Pakistani riders and the conversations that happen when the helmets come off.</p>
          <a className="store-badge" href={GOOGLE_PLAY_URL} aria-label="Find CARVAAN on Google Play">
            <img src="/img/google-play-mark.svg" width="26" height="30" alt="" />
            <span><small>GET IT ON</small><strong>Google Play</strong></span>
          </a>
        </div>
      </header>

      <section className="about-intro" aria-labelledby="about-intro-heading">
        <div className="about-intro__inner">
          <div className="about-intro__copy">
            <h2 id="about-intro-heading">About Us</h2>
            <p>CARVAAN is a motorcycle touring project built for riders in Pakistan. It’s for the person checking tyre pressure before sunrise, the friend who knows a quiet way out of town, and the rider showing up to a group meetup for the first time.</p>
            <p>A weekend loop near home and a longer ride into the valleys feel different, but both are shaped by the people you go with. We build for the way riders here already travel, with early starts, roadside stops, and time to wait for the person behind.</p>
          </div>
          <div className="about-intro__photos">
            <ResponsiveImage name="about-intro-checks" widths={[440, 800]} sizes="(max-width: 760px) 44vw, 22vw" width="1536" height="1024" alt="A rider checking a motorcycle tyre before departure" />
            <ResponsiveImage name="about-intro-meet" widths={[440, 800]} sizes="(max-width: 760px) 44vw, 22vw" width="1536" height="1024" alt="Two motorcyclists greeting each other at an early morning meetup" />
            <ResponsiveImage className="about-intro__portrait" name="about-intro-lookout" widths={[440, 800]} sizes="(max-width: 760px) 44vw, 22vw"
              width="1086" height="1448" alt="A touring rider and motorcycle overlooking a mountain lake in Pakistan" />
          </div>
        </div>
      </section>

      <div className="about-wrap">
        <section className="about-origin" aria-labelledby="about-origin-heading">
          <h2 id="about-origin-heading">OUR STORY</h2>
          <div className="about-origin__text">
            <p>CARVAAN began with conversations with Pakistani motorcyclists about what it takes to ride as a group. They told us about waiting at a turn for the last rider and explaining a meeting point over the phone when a message hadn’t gone through.</p>
            <p>We kept hearing how much of the ride depends on someone quietly doing the work beforehand. An organiser answers questions and keeps track of changes. Someone who knows the road shares where to stop. A first-time rider may be trying to work out whether the pace is right for them.</p>
            <p>Those stories shaped the project. We wanted to make it easier for a group to agree on a plan before anyone sets off, and for a rider to know where to turn when things change. Pakistan’s mountain roads, where the next stop can be a long way off, made that need especially clear.</p>
            <p>The best part of a ride is often the people you remember it with. That’s the part of touring CARVAAN was built to support, and it’s what we come back to when deciding what to build next.</p>
          </div>
        </section>

        <div className="about-purpose" id="mission-and-vision">
          <section className="about-purpose__row about-purpose__mission" aria-labelledby="about-mission">
            <div className="about-purpose__copy">
              <h2 id="about-mission">Our Mission</h2>
              <p>Our mission is to make group motorcycling in Pakistan easier to organise and easier to join. Everyone should know what a ride asks of them before they say yes, whether they are leading the route or following along for the first time.</p>
              <p>We aim to give organisers less coordination work and give riders a clearer sense of what to expect. That means designing for ordinary moments that matter, such as agreeing where to regroup or making sure a change of plan reaches the whole crew.</p>
              <p>We want the app to fit the way riders already look out for each other. The group makes the decisions. Our job is to make those decisions easier to share and act on.</p>
            </div>
            <ResponsiveImage className="about-purpose__photo" name="about-mission" widths={[560, 1120]} sizes="(max-width: 760px) 90vw, 44vw" width="1536" height="1024"
              alt="Two riders reviewing the route together beside their parked motorcycles" />
          </section>
          <section className="about-purpose__row about-purpose__vision" aria-labelledby="about-vision">
            <div className="about-purpose__copy">
              <h2 id="about-vision">Our Vision</h2>
              <p>We see a riding community where newcomers can find a group that welcomes them, and experienced riders can pass on the knowledge they’ve earned on the road.</p>
              <p>As CARVAAN grows, we want riders from different parts of Pakistan to learn from each other’s routes, habits, and local knowledge. The advice that saves a day can be as simple as knowing where the road gets rough or how early a group should leave.</p>
              <p>We want a first group ride to be the start of an ongoing connection. Over time, the rider who once needed an invitation can be the person who makes room for somebody new.</p>
            </div>
            <div className="about-purpose__pair">
              <ResponsiveImage name="about-vision-mentoring" widths={[440, 800]} sizes="(max-width: 760px) 44vw, 22vw" width="1448" height="1086"
                alt="Two motorcyclists sharing what they know about a route beside a river" />
              <ResponsiveImage name="about-vision-bridge" widths={[440, 800]} sizes="(max-width: 760px) 44vw, 22vw" width="1122" height="1402"
                alt="Three motorcycle riders crossing a stone bridge together in a mountain valley" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
