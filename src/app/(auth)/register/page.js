// src/app/(auth)/register/page.js
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../lib/api.js';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await api('/api/auth/register', { method: 'POST', body: { name, email, password } }); router.push('/dashboard'); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <div className="auth-wrap"><div className="auth-card">
      <div className="brand" style={{ marginBottom: 6 }}><span className="brand-mark">S</span>Storelet</div>
      <h1 className="h1" style={{ marginBottom: 4 }}>Open your shop</h1>
      <p className="sub" style={{ marginBottom: 24 }}>Free to start. Takes a minute.</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit}>
        <div className="field"><label>Your name</label><input className="input" value={name} onChange={e => setName(e.target.value)} autoFocus /></div>
        <div className="field"><label>Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="field"><label>Password</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="at least 8 characters" /></div>
        <button className="btn btn-block" disabled={busy}>{busy ? 'Creating your account…' : 'Create account'}</button>
      </form>
      <p className="sub" style={{ marginTop: 18 }}>Already selling? <Link className="link" href="/login">Sign in</Link></p>
    </div></div>
  );
}
