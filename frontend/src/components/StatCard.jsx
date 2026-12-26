import { motion } from 'motion/react';

export default function StatCard({ label, value, note, icon: Icon, tone = 'green', index = 0 }) {
  return (
    <motion.article
      className="stat-card"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="stat-topline"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18} /></span></div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </motion.article>
  );
}
