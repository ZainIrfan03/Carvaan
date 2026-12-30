import { AGE_GROUPS, EXPERIENCE_LEVELS, FEATURES, FREQUENCIES } from '../../shared/formOptions.cjs';
import { NAV_LABELS, ROUTES } from '../../shared/site.cjs';
import { validateWaitlist } from '../../shared/validateWaitlist.cjs';
import { useForm } from '../hooks/useForm';
import Honeypot from './Honeypot';

const endpoint = '/api/waitlist';
const fields = [
  { name: 'full_name', label: 'Full name', autoComplete: 'name', maxLength: 80, required: true },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2', maxLength: 60, required: true },
  { name: 'age_group', label: 'Age range', options: AGE_GROUPS, required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', maxLength: 20 },
  { name: 'motorcycle_model', label: 'Motorcycle model', maxLength: 80 },
  { name: 'riding_experience', label: 'Riding experience', options: EXPERIENCE_LEVELS },
  { name: 'riding_frequency', label: 'How often you ride', options: FREQUENCIES },
  { name: 'interested_features', label: 'Feature you’re most interested in', options: FEATURES },
];

function WaitlistField({ field, error, checkField }) {
  const { label, options, ...attributes } = field;
  const id = 'waitlist-' + field.name;
  const inputProps = {
    ...attributes, id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
    onBlur: checkField, onChange: error ? checkField : undefined,
  };

  return <div className="waitlist-field">
    <label htmlFor={id}>{label}{!field.required && <span>Optional</span>}</label>
    {options ? <select {...inputProps} defaultValue="">
      <option value="">{field.required ? 'Choose an option' : 'Select if applicable'}</option>
      {options.map(option => <option key={option}>{option}</option>)}
    </select> : <input {...inputProps} />}
    {error && <p className="waitlist-error" id={id + '-error'}>{error}</p>}
  </div>;
}

export default function WaitlistForm() {
  const { errors, status, busy, sent, submit, checkField } = useForm({ endpoint, validate: validateWaitlist });
  const consentError = errors.marketing_consent;

  return <section className="waitlist-form" id="waitlist-form" aria-labelledby="waitlist-form-title">
    <h2 id="waitlist-form-title">Your rider details</h2>
    <form action={endpoint} method="post" noValidate onSubmit={submit}>
      <div className="waitlist-form__fields">
        {fields.map(field => <WaitlistField key={field.name} field={field} error={errors[field.name]} checkField={checkField} />)}
      </div>
      <label className="waitlist-form__consent">
        <input type="checkbox" name="marketing_consent" value="yes" required onChange={checkField}
          aria-invalid={Boolean(consentError)} aria-describedby={consentError ? 'waitlist-consent-error' : undefined} />
        <span>Email me when CARVAAN goes live.</span>
      </label>
      {consentError && <p className="waitlist-error" id="waitlist-consent-error">{consentError}</p>}
      <p className="waitlist-form__privacy">Read our <a href={ROUTES.privacy}>Privacy Policy</a>.</p>
      <Honeypot />
      <button className="btn btn--primary" type="submit" disabled={busy}>{busy ? 'Joining…' : NAV_LABELS.waitlist}</button>
      <p className="waitlist-form__status" role="status" data-error={Boolean(status)}>
        {status?.text || (sent ? 'You’re on the waitlist. Look out for an email when CARVAAN goes live.' : '')}
      </p>
    </form>
  </section>;
}
