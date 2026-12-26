import { useEffect, useState } from 'react';
import { request } from '../api';
import { formatDate } from './formatDate';

const pageSize = 25;
const refreshInterval = 5000;

export default function ContactMessages({ onLogout }) {
  const [page, setPage] = useState(1);
  const [inbox, setInbox] = useState(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    let timer;

    async function load() {
      try {
        const result = await request('/api/admin/contact-messages?' + new URLSearchParams({ page, limit: pageSize }));
        if (!active) return;
        if (result.status === 401) {
          onLogout();
          return;
        }
        if (!result.ok) throw new Error();
        setInbox(result.data);
        setError('');
        if (result.data.page !== page) setPage(result.data.page);
      } catch {
        if (active) setError('Could not load messages. Try refreshing the inbox.');
      }
      if (active && page === 1) timer = setTimeout(load, refreshInterval);
    }

    load();
    return () => { active = false; clearTimeout(timer); };
  }, [page, revision, onLogout]);

  const current = inbox?.page === page ? inbox : null;
  const pageCount = Math.max(1, Math.ceil((inbox?.total || 0) / pageSize));

  return <section className="panel adm-inbox" aria-labelledby="contact-inbox-title">
    <header className="adm-inbox__header">
      <div>
        <h1 id="contact-inbox-title">Contact inbox</h1>
        <p id="contactCount" className="count" aria-live="polite">
          {inbox ? inbox.total + (inbox.total === 1 ? ' message' : ' messages') : 'Messages from the Contact Us form'}
        </p>
      </div>
      <button className="btn btn--ghost btn--sm" type="button" onClick={() => setRevision(value => value + 1)}>Refresh inbox</button>
    </header>
    {error && <p role="alert" className="adm-inbox__error">{error}</p>}
    {!current && !error && <p className="adm-inbox__empty" role="status">Loading messages…</p>}
    {current && current.total === 0 && <p className="adm-inbox__empty">No messages yet. New Contact Us submissions will appear here.</p>}
    {current?.rows.length > 0 && <ul id="contactRows" className="adm-inbox__list">
      {current.rows.map(item => <li className="adm-inbox__message" key={item.id}>
        <header>
          <h2>{item.name}</h2>
          <time dateTime={item.created_at}>{formatDate(item.created_at)}</time>
        </header>
        <dl className="adm-inbox__sender">
          <div><dt>Email</dt><dd>{item.email}</dd></div>
          <div><dt>Phone</dt><dd>{item.phone || '—'}</dd></div>
        </dl>
        <p className="adm-inbox__text">{item.message}</p>
      </li>)}
    </ul>}
    {pageCount > 1 && <nav className="pager" aria-label="Message pages">
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPage(page - 1)} disabled={page === 1 || !current}>Newer</button>
      <span>Page {page} of {pageCount}</span>
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPage(page + 1)} disabled={page >= pageCount || !current}>Older</button>
    </nav>}
  </section>;
}
