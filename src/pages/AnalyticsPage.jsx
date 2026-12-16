import { useMemo, useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { PERIODS, categoryTotals, filterByPeriod, useExpenseStats } from '../hooks/useExpenseStats.js';
import DonutChart from '../components/charts/DonutChart.jsx';
import BarChart from '../components/charts/BarChart.jsx';
import CategoryBreakdown from '../components/charts/CategoryBreakdown.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import { formatNaira } from '../utils/currency.js';
import { formatDate } from '../utils/dates.js';

export default function AnalyticsPage({ onAdd }) {
  const { expenses, loadSample } = useExpenses();
  const stats = useExpenseStats(expenses);
  const [period, setPeriod] = useState('3m');

  const scoped = useMemo(() => filterByPeriod(expenses, period), [expenses, period]);
  const { rows, total } = useMemo(() => categoryTotals(scoped), [scoped]);
  const biggest = useMemo(() => scoped.reduce((m, e) => (!m || e.amount > m.amount ? e : m), null), [scoped]);

  if (!expenses.length) {
    return (
      <EmptyState icon="chart" title="Nothing to analyse yet" text="Once you add a few expenses, you'll see where your money goes each month.">
        <Button onClick={onAdd}>Add expense</Button>
        <Button variant="ghost" onClick={loadSample}>Load sample data</Button>
      </EmptyState>
    );
  }

  return (
    <>
      <div className="tabs" role="group" aria-label="Time period">
        {PERIODS.map((p) => (
          <button key={p.id} aria-pressed={period === p.id} onClick={() => setPeriod(p.id)}>{p.label}</button>
        ))}
      </div>

      {rows.length ? (
        <>
          <div className="grid-2">
            <section className="card">
              <div className="card-head"><h2>Where your money went</h2></div>
              <div className="donut-wrap"><DonutChart data={rows} total={total} label="Spent" /></div>
              <dl className="facts">
                <div><dt>Transactions</dt><dd>{scoped.length}</dd></div>
                <div><dt>Average per transaction</dt><dd>{formatNaira(Math.round(total / scoped.length))}</dd></div>
                {biggest && <div><dt>Biggest expense</dt><dd>{formatNaira(biggest.amount)}<small>{biggest.description}, {formatDate(biggest.date)}</small></dd></div>}
              </dl>
            </section>
            <section className="card">
              <div className="card-head"><h2>By category</h2></div>
              <CategoryBreakdown rows={rows} />
            </section>
          </div>
        </>
      ) : (
        <EmptyState icon="chart" title="No spending in this period" text="Pick a longer period, or add an expense dated in this range." />
      )}

      <section className="card">
        <div className="card-head"><h2>Monthly spending, last 6 months</h2></div>
        <BarChart series={stats.series} />
      </section>
    </>
  );
}
