const rideProblems = [
  { icon: 'pin', title: 'Where are we meeting?', text: 'A time and a map pin in the ride chat give everyone the same starting point.' },
  { icon: 'users', title: 'Where is the rest of the group?', text: 'Check the live map at the next stop to see who is still on the road.' },
  { icon: 'sos', title: 'How do I ask for help?', text: 'Hold SOS to send your location to the riders in your group.' },
];

export default function Problem() {
  return (
    <section className="ride-problems" id="problem" aria-labelledby="problem-title">
      <h2 id="problem-title">Three questions every riding group asks</h2>
      <ul className="ride-problems__list">
        {rideProblems.map(({ icon, title, text }) => (
          <li key={icon}>
            <svg className="ic" aria-hidden="true"><use href={'#i-' + icon}/></svg>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
