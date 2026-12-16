export default function SummaryCard({ label, value, note, featured = false }) {
  return (
    <section className={`card summary ${featured ? 'summary-featured' : ''}`}>
      <h3>{label}</h3>
      <p className="summary-value">{value}</p>
      {note && <p className="summary-note">{note}</p>}
    </section>
  );
}
