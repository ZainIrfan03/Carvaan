import { useEffect, useState } from 'react';
import Brand from '../components/Brand';
import { request } from '../api';
import ContactMessages from './ContactMessages';
import DashboardStats from './DashboardStats';
import Registrations, { emptyFilters } from './Registrations';

const initialRows = { rows: [], total: 0, page: 1, limit: 25 };

export default function AdminDashboard({ onLogout }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [stats, setStats] = useState(null);
  const [messages, setMessages] = useState([]);
  const [data, setData] = useState(initialRows);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);

  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value.trim()));
  const exportUrl = '/api/admin/export.csv?' + query.toString();
  query.set('page', String(page));
  const rowsUrl = '/api/admin/registrations?' + query.toString();

  useEffect(() => {
    let active = true;
    Promise.all([request('/api/admin/stats'), request('/api/admin/contact-messages')]).then(([summary, inbox]) => {
      if (!active) return;
      if (summary.status === 401 || inbox.status === 401) onLogout();
      else if (summary.ok && inbox.ok) {
        setStats(summary.data);
        setMessages(inbox.data.rows);
      } else setError('Could not load the dashboard.');
    }).catch(() => { if (active) setError('Could not load the dashboard.'); });
    return () => { active = false; };
  }, [revision, onLogout]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const result = await request(rowsUrl);
        if (!active) return;
        if (result.status === 401) onLogout();
        else if (result.ok) setData(result.data);
        else setError('Could not load registrations.');
      } catch {
        if (active) setError('Could not load registrations.');
      }
    }, 200);
    return () => { active = false; clearTimeout(timer); };
  }, [rowsUrl, revision, onLogout]);

  function changeFilter(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
    setPage(1);
  }

  async function deleteRegistration(item) {
    if (!window.confirm('Permanently delete ' + item.email + '? This cannot be undone.')) return;
    try {
      const result = await request('/api/admin/registrations/' + item.id, undefined, 'DELETE');
      if (result.status === 401) return onLogout();
      if (!result.ok) throw new Error();
      if (data.rows.length === 1 && page > 1) setPage(page - 1);
      setRevision(current => current + 1);
    } catch {
      setError('Could not delete the registration.');
    }
  }

  async function signOut() {
    try {
      const result = await request('/api/admin/logout', {});
      if (!result.ok) throw new Error();
      onLogout();
    } catch {
      setError('Could not sign out. Please try again.');
    }
  }

  return <div id="app">
    <header className="adm-top">
      <div className="brand"><Brand linked={false} size={36} /><span className="adm-tag">Admin</span></div>
      <div className="adm-actions">
        <a className="btn btn--ghost btn--sm" id="exportBtn" href={exportUrl}>Export CSV</a>
        <button className="btn btn--ghost btn--sm" type="button" onClick={signOut}>Sign out</button>
      </div>
    </header>
    <main className="adm-main">
      {error && <p role="alert">{error}</p>}
      <DashboardStats stats={stats} />
      <Registrations cities={stats?.cities || []} filters={filters} changeFilter={changeFilter} reset={() => { setFilters(emptyFilters); setPage(1); }} data={data} changePage={setPage} onDelete={deleteRegistration} />
      <ContactMessages messages={messages} />
    </main>
  </div>;
}
