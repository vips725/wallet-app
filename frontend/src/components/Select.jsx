import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function Select({ label, value, onChange, options, placeholder = 'Choose' }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const current = options.find((o) => o.value === String(value));
  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const show = () => { setActive(Math.max(0, options.indexOf(current))); setOpen(true); };
  const pick = (o) => { if (o) onChange(o.value); setOpen(false); };
  const keys = (e) => {
    if (e.key === 'Escape' || e.key === 'Tab') return setOpen(false);
    if (!['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    if (!open) return show();
    if (e.key === 'Enter' || e.key === ' ') return pick(options[active]);
    setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % (options.length || 1));
  };
  return (
    <div className="select" ref={ref}>
      <span className="select-label">{label}</span>
      <button type="button" className="select-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => (open ? setOpen(false) : show())} onKeyDown={keys}>
        <span>{current?.label || placeholder}</span><ChevronDown size={16} />
      </button>
      {open && <ul className="select-menu" role="listbox">{options.map((o, i) => (
        <li key={o.value} role="option" aria-selected={o === current} className={i === active ? 'active' : ''} onMouseEnter={() => setActive(i)} onClick={() => pick(o)}>{o.label}{o === current && <Check size={15} />}</li>
      ))}</ul>}
    </div>
  );
}
