import { useState } from 'react';
import { useAuth } from './AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [field, setField] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = login(field.trim(), password);
    if (!ok) setError('Invalid username/email or password.');
  };

  return (
    <div className="login-overlay">
      <div className="login-card animate-fade-in">
        {/* Logo */}
        <div className="login-logo">
          <svg width="48" height="48" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="url(#lg)" />
            <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="40" y2="40">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
          <h2>LuxeStore</h2>
        </div>

        <p className="login-subtitle">Sign in to continue shopping</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="text"
              placeholder="e.g. alex or alex@luxestore.com"
              value={field}
              onChange={e => setField(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="button" className="show-pass-btn" onClick={() => setShowPass(s => !s)}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="btn btn-primary login-submit">
            Sign In
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor">
              <path d="M7 3L14 10L7 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>

        <div className="login-hint">
          <p>Demo accounts:</p>
          <div className="demo-accounts">
            <span>alex / Alex@123</span>
            <span>sophia / Sophia@123</span>
            <span>marcus / Marcus@123</span>
            <span>isabella / Isabella@123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
