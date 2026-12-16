import { getCategory } from '../../utils/categories.js';

export default function CategoryBadge({ id }) {
  const c = getCategory(id);
  return (
    <span className="badge">
      <span className="dot" style={{ background: c.color }} />
      {c.label}
    </span>
  );
}
