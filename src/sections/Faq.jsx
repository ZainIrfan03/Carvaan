import { ROUTES } from '../../shared/site.cjs';

const homeQuestions = [
  {
    question: 'How can I find out when CARVAAN is available?',
    answer: <>Join the <a href={ROUTES.waitlist}>waitlist</a> to receive a launch email. You can also check Google Play from the <a href={ROUTES.download}>download page</a>.</>,
    id: 'app-download',
  },
  {
    question: 'What should I set up before a group ride?',
    answer: <>Follow the <a href={ROUTES.how + '#organise'}>organiser’s guide</a> for the ride sheet and crew approvals. If someone else is arranging the ride, use the <a href={ROUTES.how + '#join'}>joining guide</a>.</>,
  },
  {
    question: 'How can I find the rest of my group on the road?',
    answer: 'Open the live map for your ride. Each rider sharing their location appears as a marker. If someone stops moving on the map, check the ride chat before assuming they have stopped on the road.',
  },
  {
    question: 'Why might a rider’s location stop updating?',
    answer: 'Live tracking needs location permission, a GPS signal and an internet connection. When parked, check that location access is enabled for CARVAAN and mobile data is available. Agree on a regrouping point before entering areas with patchy coverage.',
  },
  {
    question: 'Who receives an SOS during a ride?',
    answer: 'Hold the SOS button to send your current location to your riding group. The confirmation screen shows who was notified. If you need emergency services, contact them directly.',
  },
  {
    question: 'How can I report a problem with a ride?',
    answer: <>Use <a href={ROUTES.contact}>Contact Us</a>. Include your phone model, the screen you were using and what happened so the team can investigate.</>,
  },
];

export default function Faq({ id = 'faq', questions = homeQuestions }) {
  const titleId = id + '-title';
  return (
    <section className="sec sec--alt faq-section" id={id} aria-labelledby={titleId}>
      <header className="sec__head reveal"><h2 id={titleId}>Frequently Asked Questions</h2></header>
      <div className="faq">
        {questions.map(({ question, answer, id }) => (
          <details key={question} id={id}>
            <summary>{question}<svg className="ic" aria-hidden="true"><use href="#i-chev"/></svg></summary>
            <div><p>{answer}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
