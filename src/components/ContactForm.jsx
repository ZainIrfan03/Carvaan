import { validateContact } from '../../shared/validateContact.cjs';
import { useForm } from '../hooks/useForm';
import Honeypot from './Honeypot';

function ContactField({ field, label, error, checkField, multiline = false, ...attributes }) {
  const Input = multiline ? 'textarea' : 'input';
  const id = 'contact' + field[0].toUpperCase() + field.slice(1);
  return <div className="contact-page__field">
    <label className="sr-only" htmlFor={id}>{label}</label>
    <Input id={id} name={field} placeholder={label} aria-describedby={id + 'Error'} aria-invalid={Boolean(error)}
      onBlur={checkField} onChange={error ? checkField : undefined} required {...attributes} />
    <p className="contact-page__error" id={id + 'Error'}>{error}</p>
  </div>;
}

export default function ContactForm() {
  const { errors, status, busy, sent, submit, checkField } = useForm({ endpoint: '/api/contact', validate: validateContact });
  function field(name, label, props) {
    return <ContactField field={name} label={label} error={errors[name]} checkField={checkField} {...props} />;
  }

  return <div className="contact-page__card">
    <p className="eyebrow">Send a message</p>
    <h2>How can we help?</h2>
    <p className="contact-page__hint">Tell us what's on your mind and we'll get back to you by email.</p>
    <form id="contactForm" noValidate onSubmit={submit}>
      <div className="contact-page__form-row">
        {field('email', 'Email address', { type: 'email', autoComplete: 'email', maxLength: 254 })}
        {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 20 })}
      </div>
      {field('name', 'Full name', { autoComplete: 'name', maxLength: 80 })}
      {field('message', 'Tell us about your ride or question', { multiline: true, rows: 6, maxLength: 3000 })}
      <p className="contact-page__privacy">Please leave passwords and other sensitive information out of your message.</p>
      <Honeypot />
      <p className="contact-page__status" id="contactStatus" role="status" data-error={Boolean(status)}>
        {status?.text || (busy ? 'Sending your message…' : sent ? 'Thanks for reaching out. We received your message.' : '')}
      </p>
      <button className="btn btn--primary" type="submit" disabled={busy}>Send message <svg className="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>
    </form>
  </div>;
}
