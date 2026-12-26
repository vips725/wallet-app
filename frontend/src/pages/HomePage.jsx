import { Link } from 'react-router-dom';
import Art from '../components/Art';
import { useAuth } from '../context/AuthContext';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const heroStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const heroItem = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const EMAIL = 'vipsviper2@gmail.com';
const faqs = [
    ['How do I start?', 'Sign up, open the activation link we email you, then sign in.'],
    ['What can I track?', 'Income and expenses in your own categories, with charts, filters and CSV export.'],
    ['How do budgets work?', 'Set a monthly limit for an expense category. You are warned at 80% and when you go over.'],
    ['I forgot my password.', 'Choose “Forgot password” on the sign-in page to get a reset code by email.'],
    ['I did not get the activation email.', 'Check spam, then use “Resend activation email” from the forgot password page.'],
];

function Towers({ side }) {
    return (
        <svg className={`towers ${side}`} viewBox="0 0 300 700" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
            {[[20, 330, 80], [105, 190, 90], [200, 60, 100]].map(([x, top, w]) => (
                <g key={x}>
                    <path d={`M${x} 700V${top + 70}L${x + w} ${top}V700Z`} fill="#f3f3f3" stroke="#191a23" />
                    {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${x} ${top + 90 + i * 26}L${x + w} ${top + 20 + i * 29}`} stroke="#191a23" strokeOpacity=".3" />)}
                    {[1, 2, 3].map((i) => <path key={i} d={`M${x + (w * i) / 4} 700V${top + 70 - (70 * i) / 4}`} stroke="#191a23" />)}
                </g>
            ))}
        </svg>
    );
}

export default function HomePage() {
    const { isAuthenticated } = useAuth();
    const reduceMotion = useReducedMotion();
    return (
        <div className="home">
            <nav className="home-nav">
                <a href="#top" className="home-logo">⌘ moneta.</a>
                <div><a href="#top">Home</a><a href="#about">About us</a><a href="#faqs">FAQs</a><a href="#contact">Contact us</a></div>
                <Link className="button button-secondary" to={isAuthenticated ? '/dashboard' : '/login'}>{isAuthenticated ? 'Dashboard' : 'Sign in'}</Link>
            </nav>
            <motion.header className="hero" id="top" variants={heroStagger} initial={reduceMotion ? false : 'hidden'} animate="show">
                <Towers side="left" /><Towers side="right" />
                <motion.h1 variants={heroItem}>Creating clarity</motion.h1>
                <motion.p variants={heroItem}>For every rupee you earn and spend</motion.p>
                <motion.div variants={heroItem}>
                    <Button asChild size="lg" className="hero-cta">
                        <Link to={isAuthenticated ? '/dashboard' : '/register'}>
                            <span>{isAuthenticated ? 'Open dashboard' : 'Get started'}</span>
                            <ArrowRight className="hero-cta-arrow" aria-hidden="true" />
                        </Link>
                    </Button>
                </motion.div>
                <motion.div className="showcase" variants={heroItem}>
                    <motion.div className="float-card" animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>Salary received<strong>+₹65,000</strong><small>Sample entry</small></motion.div>
                    <Art />
                    <motion.div className="float-card dark" animate={reduceMotion ? undefined : { y: [0, 8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>Food budget<strong>72% used</strong><span className="meter"><i style={{ width: '72%' }} /></span></motion.div>
                </motion.div>
                <a href="#about" className="scroll-cue" aria-label="Scroll down"><i /></a>
            </motion.header>
            <div className="ribbon" aria-hidden="true">✦ Income ✦ Expenses ✦ Budgets ✦ Categories ✦ Charts ✦ CSV export ✦</div>
            <section id="about">
                <h2><mark>About</mark> us</h2>
                <p>Moneta is a money manager that keeps your income, expenses, categories and budgets in one place, so you can see where your money goes and decide what to change.</p>
                <div className="home-cards">
                    <article><h3>Record</h3><p>Add income and expenses in seconds.</p></article>
                    <article className="lime"><h3>Understand</h3><p>See monthly charts and spending by category.</p></article>
                    <article className="ink"><h3>Control</h3><p>Set budgets and get warned near the limit.</p></article>
                </div>
            </section>
            <section>
                <h2><mark>How</mark> it works</h2>
                <ol className="steps">
                    <li><b>1</b><h3>Sign up</h3><p>Create your account and activate it by email.</p></li>
                    <li><b>2</b><h3>Add entries</h3><p>Record what you earn and spend by category.</p></li>
                    <li><b>3</b><h3>Stay on track</h3><p>Check your charts and budget warnings.</p></li>
                </ol>
            </section>
            <section id="faqs">
                <h2><mark>FAQs</mark></h2>
                {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </section>
            <section id="contact" className="contact">
                <h2><mark>Contact</mark> us</h2>
                <p>Questions or problems? Write to us.</p>
                <a className="button button-primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </section>
            <footer>© {new Date().getFullYear()} Moneta</footer>
        </div>
    );
}