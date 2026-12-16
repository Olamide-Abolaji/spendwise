import SummaryCard from './SummaryCard.jsx';
import { formatNaira } from '../../utils/currency.js';
import { formatMonth, currentMonthKey } from '../../utils/dates.js';

function changeNote(change) {
  if (change === null) return 'No spending last month to compare with';
  const pct = Math.round(Math.abs(change) * 100);
  if (pct === 0) return 'About the same as last month';
  return `${pct}% ${change > 0 ? 'more' : 'less'} than last month`;
}

export default function SummaryCards({ stats }) {
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  return (
    <div className="summary-grid">
      <SummaryCard featured label={`Spent in ${formatMonth(currentMonthKey())}`} value={formatNaira(stats.monthTotal)} note={changeNote(stats.monthChange)} />
      <SummaryCard label="Total expenses" value={formatNaira(stats.total)} note="Since you started tracking" />
      <SummaryCard label="Transactions" value={stats.count} note={`${plural(stats.monthCount, 'transaction')} this month`} />
      <SummaryCard label="Top category this month" value={stats.topCategory ? stats.topCategory.label : 'None yet'} note={stats.topCategory ? `${formatNaira(stats.topCategory.value)}, ${Math.round(stats.topCategory.share * 100)}% of the month` : 'Add an expense to see it here'} />
    </div>
  );
}
