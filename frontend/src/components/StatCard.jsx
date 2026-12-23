export default function StatCard({ label, value, note, icon: Icon, tone = 'green' }) {
  return (
    <article className="stat-card">
      <div className="stat-topline"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18} /></span></div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  );
}
