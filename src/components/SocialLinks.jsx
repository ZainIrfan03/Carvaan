function SocialMark({ id }) {
  return <span className="social-links__mark" data-brand={id}>
    <img src={'/img/social/' + id + '.svg'} width="20" height="20" alt="" />
  </span>;
}

export default function SocialLinks({ profiles }) {
  return <ul className="social-links" aria-label="CARVAAN social media">
    {profiles.map(({ id, label, url }) => <li key={id}>
      {url ? (
        <a className="social-links__item" href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <SocialMark id={id} />
        </a>
      ) : (
        <span className="social-links__item" role="img" aria-label={label + ' link coming soon'} title={label + ' link coming soon'}>
          <SocialMark id={id} />
        </span>
      )}
    </li>)}
  </ul>;
}
