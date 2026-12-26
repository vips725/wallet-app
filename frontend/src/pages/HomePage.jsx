import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownLeft, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Command,
  NotebookPen, ShieldCheck, Target, Wallet,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';

const EMAIL = 'vipsviper2@gmail.com';
const faqs = [
  ['How do I start?', 'Sign up, open the activation link we email you, then sign in.'],
  ['What can I track?', 'Income and expenses in your own categories, with charts, filters and CSV export.'],
  ['How do budgets work?', 'Set a monthly limit for an expense category. You are warned at 80% and when you go over.'],
  ['I forgot my password.', 'Choose “Forgot password” on the sign-in page to get a reset code by email.'],
  ['I did not get the activation email.', 'Check spam, then use “Resend activation email” from the forgot password page.'],
];
const bars = [38, 55, 42, 68, 50, 76, 60, 88, 66, 95, 72, 84];

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <div className="home">
      <nav className="home-nav">
        <a href="#top" className="home-logo"><span className="brand-mark"><Command size={19} strokeWidth={2.3} /></span>moneta<span>.</span></a>
        <div className="home-nav-links">
          <a href="#top">Home</a><a href="#about">About us</a><a href="#faqs">FAQs</a><a href="#contact">Contact us</a>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link to={isAuthenticated ? '/dashboard' : '/login'}>{isAuthenticated ? 'Dashboard' : 'Sign in'}</Link>
        </Button>
      </nav>

      <header className="hero" id="top">
        <motion.span className="hero-badge" {...rise(0)}><span className="pulse-dot" /> Personal finance, made clear</motion.span>
        <motion.h1 {...rise(0.08)}>Creating <em>clarity</em> for every rupee</motion.h1>
        <motion.p {...rise(0.16)}>Track income, expenses, categories and budgets in one calm, glassy workspace — so you always know where your money goes.</motion.p>
        <motion.div className="hero-actions" {...rise(0.24)}>
          <Button asChild size="lg"><Link to={isAuthenticated ? '/dashboard' : '/register'}>{isAuthenticated ? 'Open dashboard' : 'Get started'} <ArrowRight size={17} /></Link></Button>
          <Button asChild size="lg" variant="secondary"><a href="#about">See how it works</a></Button>
        </motion.div>

        <motion.div className="showcase" {...rise(0.34)}>
          <div className="float-card left">Salary received<strong>+₹65,000</strong><small>Sample entry</small></div>
          <div className="glass-preview" aria-label="Sample Moneta dashboard preview">
            <div className="preview-top">
              <div><small>AVAILABLE BALANCE · SAMPLE</small><span className="preview-balance">₹84,250</span></div>
              <span className="preview-chip"><ArrowDownLeft size={14} /> +12.4% this month</span>
            </div>
            <div className="preview-grid">
              <div className="preview-tile"><small>Income</small><strong className="up">₹65,000</strong></div>
              <div className="preview-tile"><small>Expenses</small><strong className="down">₹23,480</strong></div>
              <div className="preview-tile"><small>Saved</small><strong>₹41,520</strong></div>
            </div>
            <div className="preview-bars" aria-hidden="true">
              {bars.map((h, i) => <i key={i} className={i % 3 === 2 ? 'spend' : ''} style={{ height: `${h}%` }} />)}
            </div>
          </div>
          <div className="float-card right">Food budget<strong>72% used</strong><span className="meter"><i style={{ width: '72%' }} /></span></div>
        </motion.div>
      </header>

      <div className="ribbon" aria-hidden="true">Income · Expenses · Budgets · Categories · Charts · CSV export</div>

      <motion.section id="about" {...reveal}>
        <h2><mark>About</mark> us</h2>
        <p>Moneta is a money manager that keeps your income, expenses, categories and budgets in one place, so you can see where your money goes and decide what to change.</p>
        <div className="home-cards">
          <article><span className="card-icon"><NotebookPen size={22} /></span><h3>Record</h3><p>Add income and expenses in seconds, organised by your own categories.</p></article>
          <article><span className="card-icon"><ChartNoAxesCombined size={22} /></span><h3>Understand</h3><p>See monthly cash-flow charts and spending breakdowns at a glance.</p></article>
          <article><span className="card-icon"><Target size={22} /></span><h3>Control</h3><p>Set monthly budgets and get warned before you cross the limit.</p></article>
        </div>
      </motion.section>

      <motion.section {...reveal}>
        <h2><mark>How</mark> it works</h2>
        <ol className="steps">
          <li><b>1</b><h3>Sign up</h3><p>Create your account and activate it by email. JWT-secured from day one.</p></li>
          <li><b>2</b><h3>Add entries</h3><p>Record what you earn and spend, by category, in a few taps.</p></li>
          <li><b>3</b><h3>Stay on track</h3><p>Check your charts, budgets and warnings whenever you like.</p></li>
        </ol>
        <p style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
          <ShieldCheck size={17} color="#b9ff66" /> Your data lives behind your own login — loaded live from the Moneta backend.
          <Wallet size={17} color="#b9ff66" style={{ marginLeft: 8 }} /> Free to use.
        </p>
      </motion.section>

      <motion.section id="faqs" {...reveal}>
        <h2><mark>FAQs</mark></h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </motion.section>

      <motion.section id="contact" className="contact" {...reveal}>
        <h2><mark>Contact</mark> us</h2>
        <p>Questions or problems? Write to us — we read everything.</p>
        <Button asChild size="lg"><a href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={16} /></a></Button>
      </motion.section>

      <footer>© {new Date().getFullYear()} Moneta · Made for mindful money habits</footer>
    </div>
  );
}
