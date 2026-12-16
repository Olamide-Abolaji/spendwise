import { formatNaira } from '../../utils/currency.js';

export default function CategoryBreakdown({ rows }) {
  return (
    <ul className="breakdown">
      {rows.map((r) => (
        <li key={r.id}>
          <div className="breakdown-top">
            <span className="breakdown-name"><span className="dot" style={{ background: r.color }} />{r.label}</span>
            <span className="breakdown-amt">{formatNaira(r.value)}</span>
          </div>
          <div className="progress" aria-hidden="true"><span style={{ width: `${Math.max(r.share * 100, 1.5)}%`, background: r.color }} /></div>
          <span className="breakdown-meta">{Math.round(r.share * 100)}% of spending, {r.count} {r.count === 1 ? 'transaction' : 'transactions'}</span>
        </li>
      ))}
    </ul>
  );
}
