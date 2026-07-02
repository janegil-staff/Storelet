// src/app/(auth)/register/page.js
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../lib/api.js';
import { useI18n, Controls } from '../../../components/Providers.js';

export default function Register() {
  const router = useRouter();
  const { t } = useI18n();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await api('/api/auth/register', { method: 'POST', body: { name, email, password } }); router.push('/dashboard'); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <div className="auth-wrap"><div className="auth-card">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
        <div className="brand"><span className="brand-mark">S</span>Storelet</div>
        <Controls />
      </div>
      <h1 className="h1" style={{ marginBottom: 4 }}>{t('auth.regTitle')}</h1>
      <p className="sub" style={{ marginBottom: 24 }}>{t('auth.regSub')}</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit}>
        <div className="field"><label>{t('auth.name')}</label><input className="input" value={name} onChange={e => setName(e.target.value)} autoFocus /></div>
        <div className="field"><label>{t('auth.email')}</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="field"><label>{t('auth.password')}</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={t('auth.pwHint')} /></div>
        <button className="btn btn-block" disabled={busy}>{busy ? t('auth.creating') : t('auth.createAcct')}</button>
      </form>
      <p className="sub" style={{ marginTop: 18 }}>{t('auth.haveAcct')} <Link className="link" href="/login">{t('signIn')}</Link></p>
    </div></div>
  );
}
