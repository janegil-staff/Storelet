// src/app/checkout/success/page.js
'use client';
import { Suspense } from 'react';
import Link from 'next/link';
import { useI18n } from '../../../components/Providers.js';

function Inner() {
  const { t } = useI18n();
  return (
    <div className="auth-wrap">
      <div className="card" style={{ maxWidth: 440, textAlign: 'center' }}>
        <div style={{ fontSize: 42, marginBottom: 10 }}>✓</div>
        <div className="h1" style={{ marginBottom: 8 }}>{t('success.title')}</div>
        <p className="sub">{t('success.body')}</p>
        <Link className="btn" href="/" style={{ marginTop: 20, display: 'inline-block' }}>{t('success.done')}</Link>
      </div>
    </div>
  );
}
export default function Success() {
  return <Suspense fallback={<div className="auth-wrap"><div className="muted">…</div></div>}><Inner /></Suspense>;
}
