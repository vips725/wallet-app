import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowDownLeft, ArrowLeftRight, ArrowUpRight,
  CircleHelp, Command, LayoutDashboard, LogOut, Mail, Menu, Plus, Settings2,
  Tags, WalletCards, X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { reminderApi } from '../api/services';
import { errorMessage } from '../api/http';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/income', label: 'Income', icon: ArrowDownLeft },
  { to: '/expenses', label: 'Expenses', icon: ArrowUpRight },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/categories', label: 'Categories', icon: Tags },
  { to: '/budgets', label: 'Budgets', icon: WalletCards },
  { to: '/account', label: 'Account', icon: Settings2 },
];

const titleMap = {
  '/budgets': ['Budgets', 'Monthly limits for your spending.'],
  '/account': ['Account', 'Keep your sign-in secure.'],
  '/dashboard': ['Overview', 'A clear picture of where your money goes.'],
  '/income': ['Income', 'Keep track of every rupee coming in.'],
  '/expenses': ['Expenses', 'Understand your spending, one entry at a time.'],
  '/transactions': ['Transactions', 'All your money movements in one place.'],
  '/categories': ['Categories', 'Organise your income and spending.'],
};

export default function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const page = titleMap[location.pathname] || ['Your workspace', 'Manage your money with clarity.'];
  const displayName = user?.fullName || user?.name || user?.email?.split('@')[0] || 'Your account';
  const initials = displayName.split(/[ ._-]/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'M';

  const sidebar = (
    <>
      <div className="brand-lockup"><div className="brand-mark"><Command size={20} strokeWidth={2.3} /></div><div><strong>moneta<span>.</span></strong><small>PERSONAL FINANCE</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{label === 'Overview' && <span className="nav-live-dot" />}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom"><Separator className="mb-3" />
        <div className="sidebar-tip"><div className="tip-icon"><WalletCards size={17} /></div><strong>Small steps add up.</strong><p>Build a better money habit, one day at a time.</p><span>YOUR MONEY, YOUR PACE</span></div>
        <button className="nav-link sidebar-help" onClick={() => window.open(import.meta.env.VITE_API_BASE_URL || 'https://wallet-app-yt81.onrender.com/', '_blank', 'noopener,noreferrer')}><CircleHelp size={17} /><span>Backend status</span></button>
        <button className="nav-link" onClick={() => logout()}><LogOut size={17} /><span>Sign out</span></button>
      </div>
    </>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar desktop-sidebar">{sidebar}</aside>
      {mobileOpen && <div className="mobile-scrim" onClick={() => setMobileOpen(false)}><aside className="sidebar mobile-sidebar" onClick={(event) => event.stopPropagation()}><button className="mobile-close icon-button" onClick={() => setMobileOpen(false)}><X size={19} /></button>{sidebar}</aside></div>}
      <main className="main-shell">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-divider">/</span><strong>{page[0]}</strong></div>
          <div className="topbar-actions">
            <span className="today-label">{new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date())}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="profile-trigger" aria-label="Open profile menu">
                  <span className="avatar">{initials}</span><span className="profile-name">{displayName}</span><span className="chevron">⌄</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel className="profile-menu-user"><strong>{displayName}</strong><span>{user?.email || 'Signed in'}</span></DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={async () => { try { toast.success((await reminderApi.send()).message); } catch (e) { toast.error(errorMessage(e, 'Could not send the reminder.')); } }}><Mail size={16} /> Email me a reminder</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => logout()}><LogOut size={16} /> Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <div className="page-content">
          <div className="page-heading"><div><span className="eyebrow">YOUR FINANCIAL SPACE</span><h1>{page[0]}</h1><p>{page[1]}</p></div>
            <Button className="quick-add" onClick={() => setQuickOpen(true)}><Plus size={17} /> Quick add</Button>
          </div>
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}><Outlet /></motion.div>
        </div>
        <footer className="app-footer"><span>© {new Date().getFullYear()} Moneta</span><span>Made for mindful money habits <span className="footer-heart">✳</span></span></footer>
      </main>
      <nav className="bottom-nav" aria-label="Primary">
        {links.slice(0, 5).map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <Icon size={20} strokeWidth={1.9} /><span>{label === 'Overview' ? 'Home' : label}</span>
          </NavLink>
        ))}
      </nav>
      {quickOpen && <div className="quick-popover-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setQuickOpen(false)}><div className="quick-popover"><div className="quick-popover-head"><strong>What would you like to add?</strong><button className="icon-button" onClick={() => setQuickOpen(false)}><X size={17} /></button></div><NavLink to="/income?add=1" onClick={() => setQuickOpen(false)}><span className="quick-choice-icon income"><ArrowDownLeft size={18} /></span><span><strong>New income</strong><small>Record money received</small></span></NavLink><NavLink to="/expenses?add=1" onClick={() => setQuickOpen(false)}><span className="quick-choice-icon expense"><ArrowUpRight size={18} /></span><span><strong>New expense</strong><small>Record money spent</small></span></NavLink></div></div>}
    </div>
  );
}
