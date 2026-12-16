import { formatNaira, formatNairaCompact } from '../../utils/currency.js';

/** Simple responsive column chart. The last item is highlighted as the current period. */
export default function BarChart({ series }) {
  const max = Math.max(...series.map((s) => s.value), 1);
  return (
    <div className="bars" role="img" aria-label={`Monthly spending: ${series.map((s) => `${s.label} ${formatNaira(s.value)}`).join(', ')}`}>
      {series.map((s, i) => (
        <div className="bar-col" key={s.key} title={`${s.label}: ${formatNaira(s.value)}`}>
          <span className="bar-value">{s.value ? formatNairaCompact(s.value) : ''}</span>
          <div className="bar-track">
            <div className={`bar ${i === series.length - 1 ? 'current' : ''}`} style={{ height: `${Math.max((s.value / max) * 100, s.value ? 3 : 0)}%` }} />
          </div>
          <span className="bar-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
