import { useExpenses } from '../context/ExpenseContext.jsx';
import { useExpenseStats } from '../hooks/useExpenseStats.js';
import SummaryCards from '../components/dashboard/SummaryCards.jsx';
import RecentTransactions from '../components/dashboard/RecentTransactions.jsx';
import DonutChart from '../components/charts/DonutChart.jsx';
import BarChart from '../components/charts/BarChart.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';

export default function DashboardPage({ onAdd, onNavigate }) {
  const { expenses, loadSample } = useExpenses();
  const stats = useExpenseStats(expenses);

  if (!expenses.length) {
    return (
      <EmptyState title="No expenses yet" text="Add your first expense to see your spending summary, charts and history. Or load sample data to look around first.">
        <Button onClick={onAdd}>Add your first expense</Button>
        <Button variant="ghost" onClick={loadSample}>Load sample data</Button>
      </EmptyState>
    );
  }

  const { rows, total } = stats.monthCats;
  return (
    <>
      <SummaryCards stats={stats} />
      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Spending by category this month</h2></div>
          {rows.length ? (
            <div className="donut-wrap">
              <DonutChart data={rows} total={total} label="This month" />
              <ul className="legend">
                {rows.slice(0, 5).map((r) => (
                  <li key={r.id}><span className="dot" style={{ background: r.color }} />{r.label}<b>{Math.round(r.share * 100)}%</b></li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="muted-text">Nothing spent yet this month.</p>
          )}
        </section>
        <section className="card">
          <div className="card-head"><h2>Last 6 months</h2></div>
          <BarChart series={stats.series} />
        </section>
      </div>
      <RecentTransactions expenses={expenses.slice(0, 5)} onViewAll={() => onNavigate('transactions')} />
    </>
  );
}
