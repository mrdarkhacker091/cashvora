import { useState } from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import { useCashora } from '../hooks/useCashora';

export default function Login() {
  const router = useRouter();
  const { login, showToast } = useCashora();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      showToast('All fields are required.', 'error');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login(form.username.trim(), form.email.trim());
    showToast('Welcome to CASHORA! ₦10,000 credited.', 'success');
    router.push('/app/home');
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      const res = await fetch('/api/auth/google');
      const data = await res.json();
      // Simulate OAuth flow: in production, redirect to data.consentUrl
      // For now, simulate a brief delay and auto-login with placeholder credentials
      await new Promise((r) => setTimeout(r, 1200));
      login('GoogleUser', 'user@gmail.com');
      showToast('Signed in with Google! ₦10,000 credited.', 'success');
      router.push('/app/home');
    } catch (err) {
      showToast('Google sign-in unavailable right now.', 'error');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={() => router.push('/')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666', padding: '4px' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <Logo size="sm" />
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '24px 20px 40px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#fff', marginBottom: '8px' }}>
            Login to CASHORA
          </h1>
          <p style={{ fontSize: '15px', color: '#888' }}>
            Access your tasks and claim your{' '}
            <span style={{ color: '#ffd700', fontWeight: '700' }}>₦10,000</span> welcome bonus.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            { name: 'username', label: 'Username', type: 'text', placeholder: 'Your username' },
            { name: 'email', label: 'Gmail Address', type: 'email', placeholder: 'you@gmail.com' },
            { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
          ].map((field) => (
            <div key={field.name}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '6px', letterSpacing: '0.5px' }}>
                {field.label.toUpperCase()}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                style={{
                  width: '100%',
                  background: '#141414',
                  border: '1px solid #2a2a2a',
                  borderRadius: '12px',
                  padding: '15px 16px',
                  fontSize: '15px',
                  color: '#fff',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => e.target.style.borderColor = '#00e676'}
                onBlur={(e) => e.target.style.borderColor = '#2a2a2a'}
              />
            </div>
          ))}

          {/* Primary button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              background: loading ? '#555' : 'linear-gradient(135deg, #ffd700, #ccac00)',
              color: '#000',
              border: 'none',
              borderRadius: '14px',
              padding: '17px',
              fontWeight: '800',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '8px',
            }}
          >
            {loading ? 'Signing in...' : 'Login & Claim ₦10,000'}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
          <div style={{ flex: 1, height: '1px', background: '#2a2a2a' }} />
          <span style={{ color: '#555', fontSize: '13px' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: '#2a2a2a' }} />
        </div>

        {/* Google button */}
        <button
          onClick={handleGoogle}
          disabled={googleLoading}
          style={{
            width: '100%',
            background: 'transparent',
            color: '#fff',
            border: '1px solid #2a2a2a',
            borderRadius: '14px',
            padding: '15px',
            fontWeight: '600',
            fontSize: '15px',
            cursor: googleLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          {/* Google SVG */}
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {googleLoading ? 'Connecting...' : 'Continue with Google'}
        </button>

        {/* Back link */}
        <button
          onClick={() => router.push('/')}
          style={{
            marginTop: '20px',
            background: 'none',
            border: '1px solid #2a2a2a',
            borderRadius: '12px',
            padding: '12px',
            color: '#888',
            fontSize: '14px',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Back to Home
        </button>

        <p style={{ textAlign: 'center', color: '#444', fontSize: '12px', marginTop: '24px' }}>
          By continuing, you agree to CASHORA's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
