import { formatDate } from './formatDate';

export default function ContactMessages({ messages }) {
  return <section className="panel">
    <h2>Contact messages</h2>
    <p className="count" id="contactCount">{messages.length} recent {messages.length === 1 ? 'message' : 'messages'}</p>
    <div className="tablewrap"><table>
      <thead><tr>{['Received', 'Name', 'Email', 'Phone', 'Message'].map(label => <th key={label}>{label}</th>)}</tr></thead>
      <tbody id="contactRows" className="contact-rows">
        {messages.map(item => <tr key={item.id}><td>{formatDate(item.created_at)}</td><td>{item.name}</td><td>{item.email}</td><td>{item.phone || '—'}</td><td>{item.message}</td></tr>)}
      </tbody>
    </table></div>
  </section>;
}
