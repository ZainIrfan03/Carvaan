import { FEATURES, FREQUENCIES } from '../../shared/formOptions.cjs';
import { formatDate } from './formatDate';

const columns = ['#', 'Name', 'Email', 'City', 'Age range', 'Phone', 'Motorcycle', 'Experience', 'Frequency', 'Top feature', 'Consent', 'Registered', ''];
export const emptyFilters = { search: '', city: '', frequency: '', feature: '' };

function FilterSelect({ name, label, value, options, onChange }) {
  return <select aria-label={label} value={value} onChange={event => onChange(name, event.target.value)}>
    <option value="">{label}</option>
    {options.map(option => <option key={option.value || option} value={option.value || option}>{option.label || option}</option>)}
  </select>;
}

export default function Registrations({ cities, filters, changeFilter, reset, data, changePage, onDelete }) {
  const { rows, total, page, limit } = data;
  const pages = Math.max(1, Math.ceil(total / limit));
  return <section className="panel">
    <form id="filters" className="filters" onSubmit={event => event.preventDefault()} onReset={reset}>
      <input type="search" aria-label="Search registrations" placeholder="Search name, email, city, phone, bike…" value={filters.search} onChange={event => changeFilter('search', event.target.value)} />
      <FilterSelect name="city" label="All cities" value={filters.city} options={cities.map(({ city, c }) => ({ value: city, label: city + ' (' + c + ')' }))} onChange={changeFilter} />
      <FilterSelect name="frequency" label="Any frequency" value={filters.frequency} options={FREQUENCIES} onChange={changeFilter} />
      <FilterSelect name="feature" label="Any feature" value={filters.feature} options={FEATURES} onChange={changeFilter} />
      <button className="btn btn--ghost btn--sm" type="reset">Reset</button>
    </form>
    <p className="count" aria-live="polite">{total} {total === 1 ? 'registration' : 'registrations'}</p>
    <div className="tablewrap"><table>
      <thead><tr>{columns.map(label => <th key={label}>{label}</th>)}</tr></thead>
      <tbody>
        {!rows.length && <tr><td className="empty" colSpan={columns.length}>No registrations found.</td></tr>}
        {rows.map(item => <tr key={item.id}>
          {[item.id, item.full_name, item.email, item.city, item.age_group, item.phone, item.motorcycle_model, item.riding_experience, item.riding_frequency, item.interested_features, item.marketing_consent ? 'Yes' : 'No', formatDate(item.created_at)].map((value, index) => <td key={columns[index]}>{value || '—'}</td>)}
          <td><button className="del" type="button" onClick={() => onDelete(item)}>Delete</button></td>
        </tr>)}
      </tbody>
    </table></div>
    <div className="pager">
      <button className="btn btn--ghost btn--sm" type="button" disabled={page <= 1} onClick={() => changePage(page - 1)}>← Previous</button>
      <span>Page {page} of {pages}</span>
      <button className="btn btn--ghost btn--sm" type="button" disabled={page >= pages} onClick={() => changePage(page + 1)}>Next →</button>
    </div>
  </section>;
}
