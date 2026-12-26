import { useEffect, useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CalendarDays, Download, Edit3, Plus, Search, SlidersHorizontal, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import DatePicker from '../components/DatePicker';
import Select from '../components/Select';
import { useSearchParams } from 'react-router-dom';
import Modal from '../components/Modal';
import { categoryApi, expenseApi, incomeApi } from '../api/services';
import { errorMessage } from '../api/http';
import { asArray, dateLabel, money, normalizeCategory, normalizeTransaction } from '../utils/format';
import { Skeleton } from '@/components/ui/skeleton';

const blankForm = { name: '', amount: '', date: new Date().toLocaleDateString('en-CA'), categoryId: '' };

function downloadCsv(items, filename) {
  const columns = ['Name', 'Type', 'Category', 'Date', 'Amount'];
  const rows = items.map((item) => [item.name, item.type, item.categoryName, item.date, item.amount]);
  const csv = [columns, ...rows].map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = filename; link.click();
  URL.revokeObjectURL(url);
}

export default function TransactionsPage({ type = 'ALL' }) {
  const isAll = type === 'ALL';
  const heading = type === 'INCOME' ? 'Income entries' : type === 'EXPENSE' ? 'Expense entries' : 'All transactions';
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(blankForm);
  const [kind, setKind] = useState(type === 'ALL' ? 'INCOME' : type);

  const load = async () => {
    setLoading(true);
    const requests = isAll
      ? await Promise.allSettled([incomeApi.list(), expenseApi.list(), categoryApi.list()])
      : await Promise.allSettled([(type === 'INCOME' ? incomeApi.list() : expenseApi.list()), categoryApi.list()]);
    if (isAll) {
      const [incomeResult, expenseResult, categoryResult] = requests;
      const all = [];
      if (incomeResult.status === 'fulfilled') all.push(...asArray(incomeResult.value, ['incomes', 'incomeList']).map((item) => normalizeTransaction(item, 'INCOME')));
      if (expenseResult.status === 'fulfilled') all.push(...asArray(expenseResult.value, ['expenses', 'expenseList']).map((item) => normalizeTransaction(item, 'EXPENSE')));
      setItems(all.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)));
      if (incomeResult.status === 'rejected' && expenseResult.status === 'rejected') toast.error(errorMessage(incomeResult.reason, 'Could not load transactions.'));
      if (categoryResult.status === 'fulfilled') setCategories(asArray(categoryResult.value, ['categories']).map(normalizeCategory));
    } else {
      const [listResult, categoryResult] = requests;
      if (listResult.status === 'fulfilled') setItems(asArray(listResult.value, [type.toLowerCase() + 's', 'transactions']).map((item) => normalizeTransaction(item, type)).sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)));
      else toast.error(errorMessage(listResult.reason, `Could not load ${type.toLowerCase()} entries.`));
      if (categoryResult.status === 'fulfilled') setCategories(asArray(categoryResult.value, ['categories']).map(normalizeCategory));
    }
    setLoading(false);
  };

  useEffect(() => { setKind(type === 'ALL' ? 'INCOME' : type); load(); }, [type]);

  const [params, setParams] = useSearchParams();
  useEffect(() => { if (params.get('add')) { openCreate(); setParams({}, { replace: true }); } }, [params]);

  const filtered = useMemo(() => items.filter((item) => {
    const matchesSearch = `${item.name} ${item.categoryName}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || String(item.categoryId ?? item.category?.id ?? '') === categoryFilter || item.categoryName === categoryFilter;
    const date = item.date ? new Date(item.date) : null;
    const matchesFrom = !fromDate || (date && date >= new Date(`${fromDate}T00:00:00`));
    const matchesTo = !toDate || (date && date <= new Date(`${toDate}T23:59:59`));
    return matchesSearch && matchesCategory && matchesFrom && matchesTo;
  }), [items, search, categoryFilter, fromDate, toDate]);

  const openCreate = () => { setEditing(null); setForm({ ...blankForm, date: new Date().toLocaleDateString('en-CA') }); setKind(type === 'ALL' ? 'INCOME' : type); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setKind(item.type);
    setForm({ name: item.name || '', amount: String(item.amount ?? ''), date: item.date ? new Date(item.date).toISOString().slice(0, 10) : blankForm.date, categoryId: String(item.categoryId ?? item.category?.id ?? '') });
    setModalOpen(true);
  };

  const save = async (event) => {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.name.trim() || !amount || amount <= 0 || !form.date || !form.categoryId) return toast.error('Add a name, valid amount, date and category.');
    const payload = { name: form.name.trim(), amount, date: form.date, categoryId: Number.isNaN(Number(form.categoryId)) ? form.categoryId : Number(form.categoryId), icon: categories.find((c) => String(c.id) === form.categoryId)?.icon };
    setSaving(true);
    try {
      const api = kind === 'INCOME' ? incomeApi : expenseApi;
      if (editing) await api.update(editing.id, payload); else await api.create(payload);
      toast.success(editing ? 'Transaction updated.' : `${kind === 'INCOME' ? 'Income' : 'Expense'} added.`);
      setModalOpen(false); await load();
    } catch (error) { toast.error(errorMessage(error, 'Could not save transaction.')); }
    finally { setSaving(false); }
  };

  const remove = async () => {
    if (!deleting) return;
    try {
      const api = deleting.type === 'INCOME' ? incomeApi : expenseApi;
      await api.remove(deleting.id);
      toast.success('Transaction deleted.'); setDeleting(null); await load();
    } catch (error) { toast.error(errorMessage(error, 'Could not delete transaction.')); }
  };

  const selectableCategories = categories.filter((item) => item.type === kind || item.type === (kind === 'INCOME' ? 'INCOME' : 'EXPENSE'));
  const shownCategories = isAll ? categories : categories.filter((item) => item.type === type);
  const total = filtered.reduce((sum, item) => sum + item.amount * (item.type === 'INCOME' ? 1 : -1), 0);

  return (
    <div className="content-stack">
      <section className="panel list-toolbar-panel">
        <div className="list-summary"><div><span className="eyebrow">ACTIVITY LOG</span><h3>{heading}</h3><p>{filtered.length} {filtered.length === 1 ? 'record' : 'records'} shown</p></div><div className={`list-total ${total < 0 ? 'negative' : ''}`}><span>NET IN THIS VIEW</span><strong>{total >= 0 ? '+' : '−'}{money(Math.abs(total))}</strong></div></div>
        <div className="list-controls"><div className="search-field"><Search size={17} /><input placeholder="Search transactions…" value={search} onChange={(e) => setSearch(e.target.value)} /></div><div className="control-actions"><button className={`button button-quiet ${showFilters ? 'is-selected' : ''}`} onClick={() => setShowFilters((value) => !value)}><SlidersHorizontal size={16} /> Filters</button><button className="button button-secondary" onClick={() => downloadCsv(filtered, `${type.toLowerCase()}-transactions.csv`)}><Download size={16} /> Export CSV</button><button className="button button-primary" onClick={openCreate}><Plus size={16} /> Add {type === 'INCOME' ? 'income' : type === 'EXPENSE' ? 'expense' : 'transaction'}</button></div></div>
        {showFilters && <div className="filter-row"><Select label="Category" value={categoryFilter} onChange={setCategoryFilter} options={[{ value: 'ALL', label: 'All categories' }, ...shownCategories.map((c) => ({ value: String(c.id), label: `${c.icon || ''} ${c.name}` }))]} /><DatePicker label="From" value={fromDate} onChange={setFromDate} /><DatePicker label="To" value={toDate} onChange={setToDate} /><button className="clear-filters" onClick={() => { setCategoryFilter('ALL'); setFromDate(''); setToDate(''); }}>Clear filters <X size={13} /></button></div>}
      </section>

      <section className="panel table-panel">
        {loading ? <Skeleton className="h-56 w-full" /> : filtered.length ? <div className="table-scroll"><table className="data-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>TYPE</th><th className="align-right">AMOUNT</th><th className="action-head"> </th></tr></thead><tbody>{filtered.map((item, index) => <tr key={`${item.type}-${item.id ?? index}`}><td><div className="transaction-cell"><span className={`transaction-icon ${item.type.toLowerCase()}`}>{item.icon || (item.type === 'INCOME' ? '↙' : '↗')}</span><strong>{item.name}</strong></div></td><td><span className="muted-text">{item.categoryName || 'Uncategorised'}</span></td><td><span className="muted-text">{dateLabel(item.date)}</span></td><td><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type === 'INCOME' ? 'Income' : 'Expense'}</span></td><td className={`amount-cell align-right ${item.type.toLowerCase()}`}>{item.type === 'INCOME' ? '+' : '−'}{money(item.amount)}</td><td><div className="row-actions"><button className="icon-button small" onClick={() => openEdit(item)} title="Edit"><Edit3 size={15} /></button><button className="icon-button small danger-hover" onClick={() => setDeleting(item)} title="Delete"><Trash2 size={15} /></button></div></td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-state-mark"><ArrowDownLeft size={23} /></div><strong>No matching transactions</strong><p>{items.length ? 'Try changing your search or filters.' : 'Add your first entry to start building your money history.'}</p><button className="button button-primary" onClick={openCreate}><Plus size={16} /> Add your first entry</button></div>}
      </section>

      <Modal open={modalOpen} title={editing ? 'Edit transaction' : 'Add a transaction'} onClose={() => setModalOpen(false)}>
        <form className="modal-form" onSubmit={save}>
          {isAll && <div className="type-switch"><button type="button" className={kind === 'INCOME' ? 'selected income' : ''} onClick={() => { setKind('INCOME'); setForm({ ...form, categoryId: '' }); }}><ArrowDownLeft size={15} /> Income</button><button type="button" className={kind === 'EXPENSE' ? 'selected expense' : ''} onClick={() => { setKind('EXPENSE'); setForm({ ...form, categoryId: '' }); }}><ArrowUpRight size={15} /> Expense</button></div>}
          <label>What was it for?<input autoFocus placeholder="e.g. Monthly salary, Groceries" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <div className="form-two"><label>Amount (₹)<input type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label><DatePicker label="Date" value={form.date} onChange={(date) => setForm({ ...form, date })} /></div>
          <Select label="Category" placeholder="Choose a category" value={form.categoryId} onChange={(categoryId) => setForm({ ...form, categoryId })} options={selectableCategories.map((c) => ({ value: String(c.id), label: `${c.icon || ''} ${c.name}` }))} />
          {!selectableCategories.length && <div className="inline-warning">No {kind.toLowerCase()} categories found. Create one in Categories first.</div>}
          <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button className="button button-primary" disabled={saving || !selectableCategories.length}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add transaction'}</button></div>
        </form>
      </Modal>

      <Modal open={Boolean(deleting)} title="Delete transaction?" onClose={() => setDeleting(null)}><div className="confirm-copy"><div className="confirm-icon"><Trash2 size={20} /></div><p>This will permanently remove <strong>{deleting?.name}</strong> from your records.</p></div><div className="modal-actions"><button className="button button-secondary" onClick={() => setDeleting(null)}>Keep it</button><button className="button button-danger" onClick={remove}>Delete transaction</button></div></Modal>
    </div>
  );
}
