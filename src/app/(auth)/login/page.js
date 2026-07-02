// src/app/(auth)/login/page.js
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../lib/api.js';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await api('/api/auth/login', { method: 'POST', body: { email, password } }); router.push('/dashboard'); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <div className="auth-wrap"><div className="auth-card">
      <div className="brand" style={{ marginBottom: 6 }}><span className="brand-mark">S</span>Storelet</div>
      <h1 className="h1" style={{ marginBottom: 4 }}>Welcome back</h1>
      <p className="sub" style={{ marginBottom: 24 }}>Sign in to your shop.</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit}>
        <div className="field"><label>Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} autoFocus /></div>
        <div className="field"><label>Password</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        <button className="btn btn-block" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <p className="sub" style={{ marginTop: 18 }}>New here? <Link className="link" href="/register">Open your shop</Link></p>
    </div></div>
  );
}
