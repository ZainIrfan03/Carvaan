import { useState } from 'react';
import { request } from '../api';

export function useForm({ endpoint, validate }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  function values(form) {
    return Object.fromEntries(new FormData(form));
  }

  function checkField(event) {
    const { form, name } = event.target;
    if (!name) return;
    const error = validate(values(form)).errors[name];
    setErrors(current => ({ ...current, [name]: error }));
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const payload = values(form);
    const validation = validate(payload);
    setStatus(null);
    setSent(false);
    setErrors(validation.errors);
    const firstInvalid = Object.keys(validation.errors)[0];
    if (firstInvalid) {
      form.elements[firstInvalid]?.focus();
      return;
    }
    setBusy(true);
    try {
      const result = await request(endpoint, payload);
      if (!result.ok) {
        setErrors(result.data.errors || {});
        const first = Object.keys(result.data.errors || {})[0];
        if (first) form.elements[first]?.focus();
        setStatus({ text: result.data.message || 'Please try again.', duplicate: result.status === 409 });
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setStatus({ text: 'We couldn’t reach the server. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  return { errors, status, busy, sent, submit, checkField };
}
