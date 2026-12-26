export default function DashboardStats({ stats }) {
  const cities = stats?.cities || [];
  const tiles = [['Total registrations', stats?.total], ['Last 7 days', stats?.last7], ['Today', stats?.today], ['Cities', stats ? cities.length : null]];
  const breakdown = [
    ['Most-wanted features', stats?.features || []],
    ['Riding frequency', stats?.frequencies || []],
    ['Top cities', cities.slice(0, 8).map(({ city, c }) => ({ k: city, c }))],
  ];
  return <>
    <section className="tiles" aria-label="Summary">
      {tiles.map(([label, value]) => <div className="tile" key={label}><span>{label}</span><b>{value ?? '–'}</b></div>)}
    </section>
    <section className="breakdown">
      {breakdown.map(([title, items]) => <div className="panel" key={title}>
        <h2>{title}</h2><ul className="bars">
          {items.length ? items.map(({ k, c }) => <li key={k}>
            <div className="l"><span>{k}</span><b>{c}</b></div>
            <div className="t"><i style={{ width: Math.max(4, c / Math.max(1, ...items.map(item => item.c)) * 100) + '%' }} /></div>
          </li>) : <li className="l">No data yet</li>}
        </ul>
      </div>)}
    </section>
  </>;
}
