import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Select from '../components/Select';
import { budgetApi, categoryApi } from '../api/services';
import { errorMessage } from '../api/http';
import { money, normalizeCategory } from '../utils/format';

const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(new Date().getFullYear(), new Date().getMonth() - i, 1); return { value: d.toLocaleDateString('en-CA').slice(0, 7), label: d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) }; });
export const budgetNote = { OK: 'On track', WARNING: 'Near the limit', OVER: 'Over budget' };

export default function BudgetsPage() {
  const [month, setMonth] = useState(months[0].value);
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ categoryId: '', amount: '' });
  const fail = (e) => toast.error(errorMessage(e));
  const load = () => budgetApi.list(month).then(setBudgets).catch(fail);
  useEffect(() => { load(); }, [month]);
  useEffect(() => { categoryApi.list().then((rows) => setCategories(rows.map(normalizeCategory).filter((c) => c.type === 'EXPENSE'))).catch(fail); }, []);
  const save = async (e) => {
    e.preventDefault();
    if (!form.categoryId || !(Number(form.amount) > 0)) return toast.error('Choose a category and an amount.');
    try { await budgetApi.save({ categoryId: Number(form.categoryId), amount: Number(form.amount) }); toast.success('Budget saved.'); setForm({ categoryId: '', amount: '' }); load(); } catch (err) { fail(err); }
  };
  const remove = async (b) => { if (window.confirm(`Remove the ${b.categoryName} budget?`)) { try { await budgetApi.remove(b.id); load(); } catch (e) { fail(e); } } };
  return (
    <div className="content-stack">
      <form className="panel inline-form" onSubmit={save}>
        <Select label="Expense category" value={form.categoryId} onChange={(categoryId) => setForm({ ...form, categoryId })} options={categories.map((c) => ({ value: String(c.id), label: `${c.icon} ${c.name}` }))} />
        <label className="field">Monthly limit (₹)<input type="number" min="1" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label>
        <button className="button button-primary">Save budget</button>
        <Select label="Showing month" value={month} onChange={setMonth} options={months} />
      </form>
      <div className="category-grid">{budgets.map((b) => (
        <article className={`panel budget ${b.status}`} key={b.id}>
          <div><h3>{b.categoryName}</h3><button className="icon-button" aria-label={`Delete ${b.categoryName} budget`} onClick={() => remove(b)}><Trash2 size={15} /></button></div>
          <strong>{money(b.spent)} of {money(b.amount)}</strong>
          <div className="meter"><i style={{ width: `${Math.min(100, b.percentUsed)}%` }} /></div>
          <span>{budgetNote[b.status]}, {b.percentUsed}% used</span>
        </article>
      ))}</div>
      {!budgets.length && <div className="panel empty-state"><strong>No budgets yet</strong><p>Set a monthly limit for an expense category.</p></div>}
    </div>
  );
}
