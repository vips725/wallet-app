import { useEffect, useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Edit3, Plus, Tag, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Select from '../components/Select';
import Modal from '../components/Modal';
import { categoryApi } from '../api/services';
import { errorMessage } from '../api/http';
import { asArray, normalizeCategory } from '../utils/format';

const emojiOptions = ['🏷️', '💼', '💰', '🍔', '🛒', '🏠', '🚗', '🎓', '💊', '🎮', '✈️', '☕', '💡', '🎁', '📈', '🐾'];

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('ALL');
  const [form, setForm] = useState({ name: '', type: 'EXPENSE', icon: '🏷️' });

  const load = async () => {
    setLoading(true);
    try {
      const data = await categoryApi.list();
      setCategories(asArray(data, ['categories']).map(normalizeCategory));
    } catch (error) { toast.error(errorMessage(error, 'Could not load categories.')); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const shown = useMemo(() => categories.filter((item) => tab === 'ALL' || item.type === tab), [categories, tab]);
  const [editing, setEditing] = useState(null);
  const openModal = (item) => { setEditing(item); setForm(item ? { name: item.name, type: item.type, icon: item.icon } : { name: '', type: 'EXPENSE', icon: '🏷️' }); setModalOpen(true); };
  const remove = async (item) => {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    try { await categoryApi.remove(item.id); toast.success('Category deleted.'); await load(); } catch (error) { toast.error(errorMessage(error)); }
  };
  const create = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) return toast.error('Enter a category name.');
    setSaving(true);
    try {
      const payload = { name: form.name.trim(), type: form.type.toLowerCase(), icon: form.icon };
      if (editing) await categoryApi.update(editing.id, payload); else await categoryApi.create(payload);
      toast.success('Category saved.'); setModalOpen(false); setForm({ name: '', type: 'EXPENSE', icon: '🏷️' }); await load();
    } catch (error) { toast.error(error.response?.status === 409 ? 'A category with this name already exists.' : errorMessage(error, 'Could not create category.')); }
    finally { setSaving(false); }
  };
  const incomeCount = categories.filter((item) => item.type === 'INCOME').length;
  const expenseCount = categories.filter((item) => item.type === 'EXPENSE').length;

  return (
    <div className="content-stack">
      <section className="category-intro panel"><div className="category-intro-icon"><Tag size={20} /></div><div><span className="eyebrow">YOUR ORGANISATION SYSTEM</span><h3>Make every entry easy to understand.</h3><p>Use categories to see patterns in how you earn and spend.</p></div><button className="button button-primary" onClick={() => openModal(null)}><Plus size={16} /> New category</button></section>
      <div className="category-metrics"><div className="category-metric"><span className="metric-symbol income"><ArrowDownLeft size={17} /></span><div><strong>{incomeCount}</strong><span>Income categories</span></div></div><div className="category-metric"><span className="metric-symbol expense"><ArrowUpRight size={17} /></span><div><strong>{expenseCount}</strong><span>Expense categories</span></div></div></div>
      <section className="panel category-list-panel"><div className="category-list-head"><div><span className="eyebrow">CATEGORY LIBRARY</span><h3>Your categories</h3></div><div className="segmented-tabs"><button className={tab === 'ALL' ? 'active' : ''} onClick={() => setTab('ALL')}>All <span>{categories.length}</span></button><button className={tab === 'INCOME' ? 'active' : ''} onClick={() => setTab('INCOME')}>Income</button><button className={tab === 'EXPENSE' ? 'active' : ''} onClick={() => setTab('EXPENSE')}>Expense</button></div></div>
        {loading ? <div className="category-grid-skeleton" /> : shown.length ? <div className="category-grid">{shown.map((item) => <article className="category-card" key={item.id}><span className="category-emoji">{item.icon}</span><div className="category-card-info"><strong>{item.name}</strong><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type === 'INCOME' ? 'Income' : 'Expense'}</span></div><button className="icon-button small" title="Edit category" onClick={() => openModal(item)}><Edit3 size={15} /></button><button className="icon-button small" title="Delete category" onClick={() => remove(item)}><Trash2 size={15} /></button></article>)}</div> : <div className="empty-state"><div className="empty-state-mark"><Tag size={22} /></div><strong>No categories here yet</strong><p>Create a category to organise your transactions.</p><button className="button button-primary" onClick={() => openModal(null)}><Plus size={16} /> Create category</button></div>}
      </section>
      

      <Modal open={modalOpen} title={editing ? 'Edit category' : 'Create a category'} onClose={() => setModalOpen(false)}>
        <form className="modal-form" onSubmit={create}><label>Category name<input autoFocus placeholder="e.g. Freelance, Food, Travel" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>{!editing && <Select label="Category type" value={form.type} onChange={(type) => setForm({ ...form, type })} options={[{ value: 'INCOME', label: 'Income' }, { value: 'EXPENSE', label: 'Expense' }]} />}<label>Choose an icon</label><div className="emoji-picker">{emojiOptions.map((emoji) => <button key={emoji} type="button" className={form.icon === emoji ? 'selected' : ''} onClick={() => setForm({ ...form, icon: emoji })}>{emoji}</button>)}</div><div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : 'Save category'}</button></div></form>
      </Modal>
    </div>
  );
}
