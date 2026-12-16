import { useState } from 'react';
import Field from '../ui/Field.jsx';
import Button from '../ui/Button.jsx';
import { CATEGORIES } from '../../utils/categories.js';
import { formatNaira, koboToInput, parseNairaToKobo } from '../../utils/currency.js';
import { todayISO } from '../../utils/dates.js';
import { MAX_DESCRIPTION, validateExpense } from '../../utils/validation.js';

export default function ExpenseForm({ expense, onSubmit, onCancel }) {
  const [v, setV] = useState(() =>
    expense
      ? { amount: koboToInput(expense.amount), description: expense.description, category: expense.category, date: expense.date }
      : { amount: '', description: '', category: '', date: todayISO() },
  );
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => {
    setV((s) => ({ ...s, [key]: e.target.value }));
    if (errors[key]) setErrors((s) => ({ ...s, [key]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const result = validateExpense(v);
    if (Object.keys(result.errors).length) return setErrors(result.errors);
    onSubmit(result.values);
  };

  const kobo = parseNairaToKobo(v.amount);
  const preview = Number.isFinite(kobo) && kobo > 0 ? formatNaira(kobo) : undefined;
  const describedBy = (k) => (errors[k] || (k === 'amount' && preview) ? `${k}-msg` : undefined);

  return (
    <form onSubmit={submit} noValidate>
      <Field id="amount" label="Amount (₦)" error={errors.amount} hint={preview}>
        <input id="amount" inputMode="decimal" autoComplete="off" autoFocus placeholder="0.00" value={v.amount} onChange={set('amount')} aria-invalid={!!errors.amount} aria-describedby={describedBy('amount')} />
      </Field>
      <Field id="description" label="Description" error={errors.description}>
        <input id="description" autoComplete="off" maxLength={MAX_DESCRIPTION + 20} placeholder="What was it for?" value={v.description} onChange={set('description')} aria-invalid={!!errors.description} aria-describedby={describedBy('description')} />
      </Field>
      <div className="field-row">
        <Field id="category" label="Category" error={errors.category}>
          <select id="category" value={v.category} onChange={set('category')} aria-invalid={!!errors.category} aria-describedby={describedBy('category')}>
            <option value="">Choose a category</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </Field>
        <Field id="date" label="Date" error={errors.date}>
          <input id="date" type="date" max={todayISO()} value={v.date} onChange={set('date')} aria-invalid={!!errors.date} aria-describedby={describedBy('date')} />
        </Field>
      </div>
      <div className="form-actions">
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{expense ? 'Save changes' : 'Add expense'}</Button>
      </div>
    </form>
  );
}
