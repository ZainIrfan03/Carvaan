import { useState } from 'react';
import Brand from '../components/Brand';
import { request } from '../api';

export default function AdminLogin({ onLogin, disabledMessage }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await request('/api/admin/login', Object.fromEntries(new FormData(event.currentTarget)));
      if (result.ok) onLogin();
      else setError(result.data.message || 'Sign in failed.');
    } catch {
      setError('Could not reach the server.');
    } finally {
      setBusy(false);
    }
  }

  const message = disabledMessage || error;
  return <section className="login" id="login">
    <form id="loginForm" className="formcard login__card" autoComplete="on" onSubmit={submit}>
      <Brand linked={false} />
      <h1>Admin sign in</h1>
      <div className="field"><label htmlFor="u">Username</label><input id="u" name="username" type="text" autoComplete="username" required /></div>
      <div className="field"><label htmlFor="p">Password</label><input id="p" name="password" type="password" autoComplete="current-password" required /></div>
      <p className={'err err--form' + (message ? ' show' : '')} id="loginErr" role="alert">{message}</p>
      <button className="btn btn--primary btn--block" type="submit" disabled={busy || Boolean(disabledMessage)}>Sign in</button>
    </form>
  </section>;
}
