import CategoryBadge from '../ui/CategoryBadge.jsx';
import Icon from '../ui/Icon.jsx';
import { formatNaira } from '../../utils/currency.js';
import { formatDate } from '../../utils/dates.js';

/** A table on desktop that restyles itself into stacked cards on small screens. */
export default function TransactionTable({ expenses, onEdit, onDelete }) {
  return (
    <table className="tx-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th className="num">Amount</th>
          <th><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td className="c-date">{formatDate(e.date)}</td>
            <td className="c-desc">{e.description}</td>
            <td className="c-cat"><CategoryBadge id={e.category} /></td>
            <td className="c-amt num">{formatNaira(e.amount)}</td>
            <td className="c-act">
              <button className="icon-btn" onClick={() => onEdit(e)} aria-label={`Edit ${e.description}`}><Icon name="edit" size={18} /></button>
              <button className="icon-btn danger" onClick={() => onDelete(e)} aria-label={`Delete ${e.description}`}><Icon name="trash" size={18} /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
