import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Command, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../api/http';
import { authApi, accountApi } from '../api/services';
import Art from '../components/Art';
import { Input } from '@/components/ui/input';

function AuthFrame({ children, mode }) {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/login" className="brand-lockup auth-brand"><div className="brand-mark"><Command size={20} /></div><div><strong>moneta<span>.</span></strong><small>PERSONAL FINANCE</small></div></Link>
        <div className="auth-hero-copy"><span className="eyebrow">A LITTLE MORE CLARITY</span><h1>Know where every rupee goes</h1><p>Make thoughtful decisions with a calm, clear view of your everyday finances.</p><div className="auth-perks"><span><Check size={15} /> Know where it goes</span><span><Check size={15} /> See the bigger picture</span><span><Check size={15} /> Stay in control</span></div></div>
        <Art /><div className="auth-left-foot"><span>MONETA / FINANCIAL CLARITY</span><span>01 — 0{mode === 'login' ? '1' : '2'}</span></div>
      </div>
      <div className="auth-right"><div className="auth-form-wrap">{children}</div><div className="auth-right-foot">Secure access to your personal finance workspace.</div></div>
    </div>
  );
}

export function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (!form.email.trim() || !form.password) return toast.error('Enter your email and password.');
    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      toast.success('Welcome back.');
      navigate('/dashboard', { replace: true });
    } catch (error) { toast.error(errorMessage(error, 'Unable to sign in.')); }
    finally { setLoading(false); }
  };

  return <AuthFrame mode="login"><div className="auth-kicker">WELCOME BACK</div><h2>Sign in to your<br /><span>account.</span></h2><p className="auth-subtitle">Pick up right where you left off.</p>
    <form className="auth-form" onSubmit={submit}>
      <label>Email address</label><div className="input-with-icon"><Mail size={17} /><Input type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
      <label>Password</label><div className="input-with-icon"><LockKeyhole size={17} /><Input type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /><button type="button" className="field-action" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
      <button className="button button-primary auth-submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'} <ArrowRight size={17} /></button>
    </form>
    <div className="auth-switch"><Link to="/forgot">Forgot password or no activation email?</Link></div>
    <div className="auth-switch">New to Moneta? <Link to="/register">Create an account <ArrowRight size={14} /></Link></div>
    <div className="auth-note"><LockKeyhole size={14} /> Your account is protected with JWT authentication.</div>
  </AuthFrame>;
}

export function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,64}$/.test(form.password)) return toast.error('Use 8 or more characters with a letter and a number.');
    setLoading(true);
    try {
      await register(form.fullName.trim(), form.email.trim(), form.password);
      setComplete(true);
      toast.success('Account created. Check your email if activation is required.');
    } catch (error) { toast.error(errorMessage(error, 'Unable to create account.')); }
    finally { setLoading(false); }
  };

  if (complete) return <AuthFrame mode="register"><div className="success-mark"><Check size={28} /></div><div className="auth-kicker">YOU'RE ON YOUR WAY</div><h2>Account created<br /><span>successfully.</span></h2><p className="auth-subtitle">Your backend has received your registration. If email activation is enabled, open the activation link sent to your inbox before signing in.</p><button className="button button-primary auth-submit" onClick={() => navigate('/login')}>Go to sign in <ArrowRight size={17} /></button></AuthFrame>;

  return <AuthFrame mode="register"><div className="auth-kicker">START WITH CLARITY</div><h2>Create your<br /><span>account.</span></h2><p className="auth-subtitle">A better relationship with money starts here.</p>
    <form className="auth-form" onSubmit={submit}>
      <label>Full name</label><div className="input-with-icon"><UserRound size={17} /><Input autoComplete="name" placeholder="Your name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required /></div>
      <label>Email address</label><div className="input-with-icon"><Mail size={17} /><Input type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
      <label>Password</label><div className="input-with-icon"><LockKeyhole size={17} /><Input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="8+ characters, letter and number" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} /><button type="button" className="field-action" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
      <button className="button button-primary auth-submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'} <ArrowRight size={17} /></button>
    </form>
    <div className="auth-switch">Already have an account? <Link to="/login">Sign in <ArrowRight size={14} /></Link></div>
    <div className="auth-note"><LockKeyhole size={14} /> Your credentials are sent directly to your Spring Boot API.</div>
  </AuthFrame>;
}

export function ActivatePage() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState('Activating your account…');
  const [done, setDone] = useState(false);
  useEffect(() => {
    const token = params.get('token');
    if (!token) { setStatus('The activation token is missing.'); return; }
    authApi.activate(token).then(() => { setStatus('Your account is active. You can sign in now.'); setDone(true); })
      .catch((error) => setStatus(errorMessage(error, 'Account activation failed.')));
  }, [params]);
  return <AuthFrame mode="login"><div className="auth-kicker">ACCOUNT ACTIVATION</div><h2>{done ? 'All set.' : 'One moment.'}</h2><p className="auth-subtitle">{status}</p><Link className="button button-primary auth-submit button-link" to="/login">Continue to sign in <ArrowRight size={17} /></Link></AuthFrame>;
}

export function ForgotPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', token: '', newPassword: '' });
  const [sent, setSent] = useState(false);
  const run = async (call, after) => { try { toast.success((await call).message); after?.(); } catch (e) { toast.error(errorMessage(e)); } };
  const input = (key, label, type = 'text') => <label className="field">{label}<Input type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value.trim() })} /></label>;
  return <AuthFrame mode="login"><h2>Reset your password</h2>
    <form className="auth-form" onSubmit={(e) => { e.preventDefault(); sent ? run(accountApi.reset({ token: form.token, newPassword: form.newPassword }), () => navigate('/login')) : run(accountApi.forgot(form.email), () => setSent(true)); }}>
      {sent ? <>{input('token', 'Reset code from your email')}{input('newPassword', 'New password', 'password')}</> : input('email', 'Email address', 'email')}
      <button className="button button-primary auth-submit">{sent ? 'Set new password' : 'Send reset code'}</button>
      {!sent && <button type="button" className="button button-secondary" onClick={() => form.email ? run(accountApi.resend(form.email)) : toast.error('Enter your email first.')}>Resend activation email</button>}
    </form>
    <div className="auth-switch"><Link to="/login">Back to sign in</Link></div>
  </AuthFrame>;
}
