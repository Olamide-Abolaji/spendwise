import Icon from '../ui/Icon.jsx';
import { NAV } from './Sidebar.jsx';

export default function MobileNav({ view, onNavigate }) {
  return (
    <nav className="mobile-nav" aria-label="Main">
      {NAV.map((item) => (
        <button key={item.id} aria-current={view === item.id ? 'page' : undefined} onClick={() => onNavigate(item.id)}>
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
