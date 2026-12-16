import CategoryBadge from '../ui/CategoryBadge.jsx';
import { formatNaira } from '../../utils/currency.js';
import { formatDate } from '../../utils/dates.js';

export default function RecentTransactions({ expenses, onViewAll }) {
  return (
    <section className="card">
      <div className="card-head">
        <h2>Recent transactions</h2>
        <button className="link-btn" onClick={onViewAll}>View all</button>
      </div>
      <ul className="recent">
        {expenses.map((e) => (
          <li key={e.id}>
            <div>
              <p className="recent-desc">{e.description}</p>
              <p className="recent-meta"><CategoryBadge id={e.category} /> <span>{formatDate(e.date)}</span></p>
            </div>
            <span className="num">{formatNaira(e.amount)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
