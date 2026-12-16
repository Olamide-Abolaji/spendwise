import Icon from '../ui/Icon.jsx';
import { CATEGORIES } from '../../utils/categories.js';
import { formatMonth } from '../../utils/dates.js';

export default function TransactionFilters({ filters, onChange, months }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  return (
    <div className="filters">
      <div className="search">
        <Icon name="search" size={18} />
        <input type="search" placeholder="Search descriptions" aria-label="Search descriptions" value={filters.query} onChange={set('query')} />
      </div>
      <select aria-label="Filter by category" value={filters.category} onChange={set('category')}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select>
      <select aria-label="Filter by month" value={filters.month} onChange={set('month')}>
        <option value="">All months</option>
        {months.map((m) => <option key={m} value={m}>{formatMonth(m)}</option>)}
      </select>
    </div>
  );
}
