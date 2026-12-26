import { useCallback, useEffect, useState } from 'react';
import { request } from '../api';
import AdminLogin from '../admin/AdminLogin';
import AdminDashboard from '../admin/AdminDashboard';

export default function AdminPage() {
  const [session, setSession] = useState('checking');
  const [disabledMessage, setDisabledMessage] = useState('');
  const logout = useCallback(() => setSession('signed-out'), []);

  useEffect(() => {
    request('/api/admin/me').then(result => {
      if (result.status === 503) setDisabledMessage(result.data.message);
      setSession(result.ok ? 'signed-in' : 'signed-out');
    }).catch(logout);
  }, [logout]);

  if (session === 'checking') return <div className="login" role="status">Checking admin session…</div>;
  if (session === 'signed-in') return <AdminDashboard onLogout={logout} />;
  return <AdminLogin disabledMessage={disabledMessage} onLogin={() => setSession('signed-in')} />;
}
