import { useMemo, useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import TransactionTable from '../components/expenses/TransactionTable.jsx';
import TransactionFilters from '../components/expenses/TransactionFilters.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import { formatNaira } from '../utils/currency.js';
import { monthKey } from '../utils/dates.js';

const NO_FILTERS = { query: '', category: '', month: '' };

export default function TransactionsPage({ onAdd, onEdit, onDelete }) {
  const { expenses, loadSample } = useExpenses();
  const [filters, setFilters] = useState(NO_FILTERS);

  const months = useMemo(() => [...new Set(expenses.map((e) => monthKey(e.date)))].sort().reverse(), [expenses]);

  const visible = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return expenses.filter(
      (e) =>
        (!q || e.description.toLowerCase().includes(q)) &&
        (!filters.category || e.category === filters.category) &&
        (!filters.month || monthKey(e.date) === filters.month),
    );
  }, [expenses, filters]);

  if (!expenses.length) {
    return (
      <EmptyState icon="list" title="No transactions yet" text="Every expense you add will show up here, where you can search, edit or delete it.">
        <Button onClick={onAdd}>Add expense</Button>
        <Button variant="ghost" onClick={loadSample}>Load sample data</Button>
      </EmptyState>
    );
  }

  const sum = visible.reduce((s, e) => s + e.amount, 0);
  return (
    <section className="card flush">
      <div className="card-pad">
        <TransactionFilters filters={filters} onChange={setFilters} months={months} />
        <p className="result-meta" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'transaction' : 'transactions'}, totalling {formatNaira(sum)}
        </p>
      </div>
      {visible.length ? (
        <TransactionTable expenses={visible} onEdit={onEdit} onDelete={onDelete} />
      ) : (
        <EmptyState icon="search" title="No matching transactions" text="Try a different search or clear the filters.">
          <Button variant="ghost" onClick={() => setFilters(NO_FILTERS)}>Clear filters</Button>
        </EmptyState>
      )}
    </section>
  );
}
