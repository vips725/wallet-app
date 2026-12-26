import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, CalendarDays, CircleDollarSign, RefreshCw, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import toast from 'react-hot-toast';
import { dashboardApi, incomeApi, expenseApi, categoryApi, budgetApi } from '../api/services';
import { asArray, categoryName, dateLabel, money, monthKey, normalizeCategory, normalizeTransaction, shortDate } from '../utils/format';
import { errorMessage } from '../api/http';
import Art from '../components/Art';
import StatCard from '../components/StatCard';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useReducedMotion } from 'motion/react';

const COLORS = ['#b9ff66', '#34d399', '#a3e635', '#6ee7b7', '#4ade80', '#d9f99d'];
const tooltipStyle = { background: 'rgba(6,35,26,.92)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 16, color: '#ecfdf5', backdropFilter: 'blur(16px)', fontVariantNumeric: 'tabular-nums' };

function useCountUp(value, duration = 900) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (reduce) { setDisplay(value); from.current = value; return; }
    const start = performance.now(); const startValue = from.current;
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(startValue + (value - startValue) * eased);
      if (t < 1) frame = requestAnimationFrame(tick); else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reduce]);
  return display;
}

function buildMonthly(incomes, expenses) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    return { key: monthKey(date), month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date), income: 0, expense: 0 };
  });
  const index = new Map(months.map((item, i) => [item.key, i]));
  incomes.forEach((item) => { const i = index.get(monthKey(item.date)); if (i !== undefined) months[i].income += item.amount; });
  expenses.forEach((item) => { const i = index.get(monthKey(item.date)); if (i !== undefined) months[i].expense += item.amount; });
  return months;
}

function formatAxis(value) {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}k`;
  return `₹${value}`;
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({});
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  const load = async (quiet = false) => {
    if (!quiet) setLoading(true);
    const [summaryResult, incomeResult, expenseResult, categoryResult] = await Promise.allSettled([
      dashboardApi.summary(), incomeApi.list(), expenseApi.list(), categoryApi.list(),
    ]);
    if (summaryResult.status === 'fulfilled') setSummary(summaryResult.value || {});
    if (incomeResult.status === 'fulfilled') setIncomes(asArray(incomeResult.value, ['incomes', 'incomeList']).map((item) => normalizeTransaction(item, 'INCOME')));
    if (expenseResult.status === 'fulfilled') setExpenses(asArray(expenseResult.value, ['expenses', 'expenseList']).map((item) => normalizeTransaction(item, 'EXPENSE')));
    if (categoryResult.status === 'fulfilled') setCategories(asArray(categoryResult.value, ['categories']).map(normalizeCategory));
    if (incomeResult.status === 'rejected' && expenseResult.status === 'rejected' && summaryResult.status === 'rejected') {
      toast.error(errorMessage(summaryResult.reason, 'Could not load dashboard data.'));
    }
    setLoading(false);
  };

  const [alerts, setAlerts] = useState([]);
  useEffect(() => { load(); budgetApi.list().then((rows) => setAlerts(rows.filter((b) => b.status !== 'OK'))).catch(() => {}); }, []);

  const totalIncome = Number(summary?.totalIncome ?? summary?.income ?? incomes.reduce((sum, item) => sum + item.amount, 0));
  const totalExpense = Number(summary?.totalExpense ?? summary?.expense ?? expenses.reduce((sum, item) => sum + item.amount, 0));
  const balance = Number(summary?.totalBalance ?? summary?.balance ?? totalIncome - totalExpense);
  const monthly = useMemo(() => buildMonthly(incomes, expenses), [incomes, expenses]);
  const recent = useMemo(() => [...incomes, ...expenses].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 6), [incomes, expenses]);
  const expenseByCategory = useMemo(() => {
    const result = new Map();
    expenses.forEach((item) => result.set(item.categoryName || categoryName(item), (result.get(item.categoryName || categoryName(item)) || 0) + item.amount));
    return [...result.entries()].map(([name, value]) => ({ name, value }));
  }, [expenses]);
  const expenseShare = totalIncome > 0 ? Math.min(100, Math.round((totalExpense / totalIncome) * 100)) : 0;
  const firstName = (summary?.fullName || summary?.name || '').split(' ')[0];
  const animatedBalance = useCountUp(balance);

  return (
    <div className="dashboard-stack">
      {alerts.map((b) => <Link to="/budgets" className="budget-alert" key={b.id}>{b.categoryName}: {b.status === 'OVER' ? 'over budget' : 'near the limit'} ({b.percentUsed}% used)</Link>)}
      <motion.section className="welcome-banner" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
        <div className="welcome-copy"><Badge className="mb-4"><span className="pulse-dot" /> Your money at a glance</Badge><h2>{firstName ? `Good to see you, ${firstName}.` : 'Make room for better money habits.'}</h2><p>Every number tells a story. Here's how yours is looking.</p></div>
        <Art />
        <div className="welcome-balance"><span>AVAILABLE BALANCE</span><strong>{money(animatedBalance)}</strong><small><Activity size={13} /> Based on your recorded activity</small></div>
      </motion.section>

      <div className="stats-grid">
        <StatCard label="Total income" value={money(totalIncome)} note={`${incomes.length} recorded entries`} icon={ArrowDownLeft} tone="green" index={0} />
        <StatCard label="Total expenses" value={money(totalExpense)} note={`${expenses.length} recorded entries`} icon={ArrowUpRight} tone="peach" index={1} />
        <StatCard label="Net balance" value={money(balance)} note="Income minus expenses" icon={Wallet} tone="blue" index={2} />
        <StatCard label="Spending ratio" value={`${expenseShare}%`} note="Expenses as a share of income" icon={CircleDollarSign} tone="violet" index={3} />
      </div>

      <div className="dashboard-grid-main">
        <section className="panel trend-panel">
          <div className="panel-heading"><div><span className="eyebrow">CASH FLOW</span><h3>Income vs. expenses</h3><p>Monthly activity over the last six months</p></div><button className="icon-button refresh-button" title="Refresh data" onClick={() => load(true)}><RefreshCw size={17} /></button></div>
          {loading ? <Skeleton className="h-[300px] w-full" /> : <div className="trend-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={monthly} margin={{ top: 12, right: 8, left: -15, bottom: 0 }} barGap={3}><CartesianGrid stroke="rgba(255,255,255,.1)" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'rgba(209,250,229,.55)', fontSize: 12 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(209,250,229,.55)', fontSize: 11 }} tickFormatter={formatAxis} /><Tooltip cursor={{ fill: 'rgba(255,255,255,.06)' }} formatter={(value) => money(value)} contentStyle={tooltipStyle} itemStyle={{ color: '#ecfdf5' }} labelStyle={{ color: '#b9ff66', fontWeight: 700 }} /><Bar dataKey="income" name="Income" fill="#b9ff66" radius={[5, 5, 0, 0]} /><Bar dataKey="expense" name="Expenses" fill="rgba(253,164,175,.9)" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div>}
          <div className="chart-legend"><span><i className="legend-dot income-dot" /> Income</span><span><i className="legend-dot expense-dot" /> Expenses</span></div>
        </section>

        <section className="panel category-panel">
          <div className="panel-heading"><div><span className="eyebrow">SPENDING BREAKDOWN</span><h3>Where it goes</h3><p>Expenses grouped by category</p></div></div>
          {expenseByCategory.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={expenseByCategory} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="91%" paddingAngle={3} stroke="none">{expenseByCategory.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip formatter={(value) => money(value)} contentStyle={tooltipStyle} itemStyle={{ color: '#ecfdf5' }} labelStyle={{ color: '#b9ff66', fontWeight: 700 }} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{money(totalExpense)}</strong><span>TOTAL SPENT</span></div></div><div className="category-legend">{expenseByCategory.slice(0, 4).map((entry, index) => <div key={entry.name}><span><i style={{ background: COLORS[index % COLORS.length] }} />{entry.name}</span><strong>{money(entry.value)}</strong></div>)}</div></> : <div className="empty-chart"><div className="empty-chart-icon"><CalendarDays size={21} /></div><strong>No spending data yet</strong><span>Add an expense to see your breakdown.</span></div>}
        </section>
      </div>

      <section className="panel recent-panel">
        <div className="panel-heading recent-heading"><div><span className="eyebrow">LATEST ACTIVITY</span><h3>Recent transactions</h3><p>Your latest recorded money movements</p></div><Link to="/transactions" className="text-link">View all <ArrowRight size={15} /></Link></div>
        {loading ? <Skeleton className="h-44 w-full" /> : recent.length ? <div className="table-scroll"><table className="data-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>TYPE</th><th className="align-right">AMOUNT</th></tr></thead><tbody>{recent.map((item, index) => <tr key={`${item.type}-${item.id ?? index}`}><td><div className="transaction-cell"><span className={`transaction-icon ${item.type.toLowerCase()}`}>{item.icon || (item.type === 'INCOME' ? '↙' : '↗')}</span><strong>{item.name}</strong></div></td><td><span className="muted-text">{item.categoryName || 'Uncategorised'}</span></td><td><span className="muted-text">{dateLabel(item.date)}</span></td><td><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type === 'INCOME' ? 'Income' : 'Expense'}</span></td><td className={`amount-cell align-right ${item.type.toLowerCase()}`}>{item.type === 'INCOME' ? '+' : '−'}{money(item.amount)}</td></tr>)}</tbody></table></div> : <div className="empty-state compact-empty"><strong>No transactions yet</strong><p>Add your first income or expense and it will show up here.</p><div><Link to="/income" className="button button-secondary">Add income</Link><Link to="/expenses" className="button button-primary">Add expense</Link></div></div>}
      </section>
      <div className="dashboard-footnote"><span className="pulse-dot" /> Your data is loaded live from your Money Manager backend. <span>{categories.length} categories available</span></div>
    </div>
  );
}
