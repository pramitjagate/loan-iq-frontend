import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState('applicant');
  const [email, setEmail] = useState('applicant@demo.com');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const switchRole = r => {
    setRole(r);
    setEmail(r === 'applicant' ? 'applicant@demo.com' : 'underwriter@demo.com');
    setPassword('demo123'); setError('');
  };
  const handleLogin = async () => {
    setLoading(true); setError('');
    try { await login(email, password); }
    catch (err) { setError(err.message || 'Invalid credentials'); }
    finally { setLoading(false); }
  };
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">LoanIQ</div>
        <div className="auth-tagline">Loan Origination Portal</div>
        <div className="auth-tabs">
          <button className={'auth-tab' + (role === 'applicant' ? ' active' : '')} onClick={() => switchRole('applicant')}>Applicant</button>
          <button className={'auth-tab' + (role === 'underwriter' ? ' active' : '')} onClick={() => switchRole('underwriter')}>Underwriter</button>
        </div>
        <div className="demo-hint">Demo: <strong>{role === 'applicant' ? 'applicant@demo.com' : 'underwriter@demo.com'}</strong> / <strong>demo123</strong></div>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="field"><label>Email</label><input value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="field"><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} /></div>
        <button className="btn btn-primary btn-full" onClick={handleLogin} disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
      </div>
    </div>
  );
}
