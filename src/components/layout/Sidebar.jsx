import Icon from '../ui/Icon.jsx';

export const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'transactions', label: 'Transactions', icon: 'list' },
  { id: 'analytics', label: 'Analytics', icon: 'chart' },
];

export default function Sidebar({ view, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">₦</span>
        <span className="brand-name">SpendWise</span>
      </div>
      <nav aria-label="Main">
        {NAV.map((item) => (
          <button key={item.id} className="nav-link" aria-current={view === item.id ? 'page' : undefined} onClick={() => onNavigate(item.id)}>
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </nav>
      <p className="sidebar-note">
        <Icon name="lock" size={16} />
        Your expenses are saved only in this browser. Nothing is uploaded.
      </p>
    </aside>
  );
}
