import { useState } from 'react';
import { useExpenses } from './context/ExpenseContext.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import PageHeader from './components/layout/PageHeader.jsx';
import Modal from './components/ui/Modal.jsx';
import ConfirmDialog from './components/ui/ConfirmDialog.jsx';
import ExpenseForm from './components/expenses/ExpenseForm.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import TransactionsPage from './pages/TransactionsPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import { formatNaira } from './utils/currency.js';

const PAGES = {
  dashboard: { title: 'Dashboard', subtitle: 'Your spending at a glance', Page: DashboardPage },
  transactions: { title: 'Transactions', subtitle: 'Search, edit and manage every expense', Page: TransactionsPage },
  analytics: { title: 'Analytics', subtitle: 'See which categories take the most', Page: AnalyticsPage },
};

export default function App() {
  const { addExpense, updateExpense, deleteExpense } = useExpenses();
  const [view, setView] = useState('dashboard');
  const [form, setForm] = useState(null); // { expense } while the add/edit modal is open
  const [pendingDelete, setPendingDelete] = useState(null);
  const { title, subtitle, Page } = PAGES[view];

  const openAdd = () => setForm({ expense: null });
  const saveExpense = (values) => {
    if (form.expense) updateExpense({ ...values, id: form.expense.id });
    else addExpense(values);
    setForm(null);
  };

  return (
    <div className="app">
      <Sidebar view={view} onNavigate={setView} />
      <main className="main">
        <PageHeader title={title} subtitle={subtitle} onAdd={openAdd} />
        <Page onAdd={openAdd} onNavigate={setView} onEdit={(expense) => setForm({ expense })} onDelete={setPendingDelete} />
      </main>
      <MobileNav view={view} onNavigate={setView} />

      {form && (
        <Modal title={form.expense ? 'Edit expense' : 'Add expense'} onClose={() => setForm(null)}>
          <ExpenseForm expense={form.expense} onSubmit={saveExpense} onCancel={() => setForm(null)} />
        </Modal>
      )}
      {pendingDelete && (
        <ConfirmDialog
          title="Delete this expense?"
          message={`“${pendingDelete.description}” for ${formatNaira(pendingDelete.amount)} will be removed permanently.`}
          confirmLabel="Delete expense"
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => { deleteExpense(pendingDelete.id); setPendingDelete(null); }}
        />
      )}
    </div>
  );
}
