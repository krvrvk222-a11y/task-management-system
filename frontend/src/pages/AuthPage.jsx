import { useState } from 'react';
import { CheckSquare, Eye, EyeOff } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const registerMode = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function change(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function submit(event) {
    event.preventDefault();
    setError(''); setLoading(true);
    try {
      if (registerMode) await register(form); else await login({ email: form.email, password: form.password });
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Something went wrong'); }
    finally { setLoading(false); }
  }

  return <div className="auth-page"><div className="auth-visual"><div className="auth-visual-inner"><div className="brand light"><span className="brand-mark">✓</span>TaskFlow</div><h1>Turn busy work into <span>clear progress.</span></h1><p>Manage tasks, track momentum, and see what needs attention without the spreadsheet chaos.</p><div className="feature-list"><div>✓ Simple task management</div><div>✓ Useful analytics at a glance</div><div>✓ Fast, responsive workspace</div></div></div></div><div className="auth-panel"><div className="auth-form-wrap"><div className="mobile-brand"><CheckSquare size={26}/> TaskFlow</div><p className="eyebrow">{registerMode ? 'GET STARTED' : 'WELCOME BACK'}</p><h2>{registerMode ? 'Create your account' : 'Sign in to TaskFlow'}</h2><p className="auth-subtitle">{registerMode ? 'Start organizing your work in minutes.' : 'Your tasks are waiting for you.'}</p>
    <form onSubmit={submit} className="auth-form">
      {registerMode && <label className="field"><span>Full name</span><input name="name" value={form.name} onChange={change} placeholder="Karthik" minLength="2" required /></label>}
      <label className="field"><span>Email</span><input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required /></label>
      <label className="field"><span>Password</span><div className="password-field"><input type={show ? 'text' : 'password'} name="password" value={form.password} onChange={change} placeholder="At least 6 characters" minLength="6" required /><button type="button" onClick={() => setShow((value) => !value)} aria-label="Toggle password visibility">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
      {error && <div className="error-box">{error}</div>}
      <button className="button primary wide" disabled={loading}>{loading ? 'Please wait...' : registerMode ? 'Create account' : 'Sign in'}</button>
    </form>
    <p className="auth-switch">{registerMode ? 'Already have an account?' : 'New to TaskFlow?'} <Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create an account'}</Link></p>
  </div></div></div>;
}
