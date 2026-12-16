import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';

export default function PageHeader({ title, subtitle, onAdd }) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <Button onClick={onAdd}>
        <Icon name="plus" size={18} />
        Add expense
      </Button>
    </header>
  );
}
