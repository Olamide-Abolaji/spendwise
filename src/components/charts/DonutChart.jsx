import { formatNairaCompact } from '../../utils/currency.js';

export default function DonutChart({ data, total, label = 'Total' }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const summary = data.map((d) => `${d.label} ${Math.round(d.share * 100)}%`).join(', ');

  return (
    <svg className="donut" viewBox="0 0 200 200" role="img" aria-label={`Spending by category: ${summary}`}>
      <circle cx="100" cy="100" r={r} fill="none" stroke="var(--line)" strokeWidth="22" />
      {data.map((d) => {
        const len = (d.value / total) * c;
        const circle = (
          <circle key={d.id} cx="100" cy="100" r={r} fill="none" stroke={d.color} strokeWidth="22"
            strokeDasharray={`${Math.max(len - 1.5, 0)} ${c - Math.max(len - 1.5, 0)}`}
            strokeDashoffset={-offset} transform="rotate(-90 100 100)">
            <title>{`${d.label}: ${Math.round(d.share * 100)}%`}</title>
          </circle>
        );
        offset += len;
        return circle;
      })}
      <text x="100" y="98" textAnchor="middle" className="donut-value">{formatNairaCompact(total)}</text>
      <text x="100" y="118" textAnchor="middle" className="donut-label">{label}</text>
    </svg>
  );
}
