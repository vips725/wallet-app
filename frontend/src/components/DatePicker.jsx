import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { dateLabel } from '../utils/format';

const iso = (d) => d.toLocaleDateString('en-CA');
export default function DatePicker({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(new Date());
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const y = view.getFullYear(), m = view.getMonth();
  const toggle = () => { if (!open) setView(value ? new Date(`${value}T00:00`) : new Date()); setOpen(!open); };
  const move = (step) => setView(new Date(y, m + step, 1));
  return (
    <div className="select" ref={ref} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <span className="select-label">{label}</span>
      <button type="button" className="select-trigger" aria-label={label} aria-expanded={open} onClick={toggle}><span>{value ? dateLabel(value) : 'Any date'}</span><CalendarDays size={16} /></button>
      {open && <div className="calendar">
        <div className="calendar-head"><button type="button" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft size={16} /></button><strong>{view.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</strong><button type="button" aria-label="Next month" onClick={() => move(1)}><ChevronRight size={16} /></button></div>
        <div className="calendar-grid">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <small key={d}>{d}</small>)}
          {Array.from({ length: new Date(y, m, 1).getDay() }, (_, i) => <span key={`b${i}`} />)}
          {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => { const day = iso(new Date(y, m, i + 1)); return <button type="button" key={day} data-day={day} className={day === value ? 'picked' : day === iso(new Date()) ? 'today' : ''} onClick={() => { onChange(day); setOpen(false); }}>{i + 1}</button>; })}
        </div>
      </div>}
    </div>
  );
}
