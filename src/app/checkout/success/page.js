// src/app/checkout/success/page.js
'use client';
import { Suspense } from 'react';
import Link from 'next/link';

function SuccessInner() {
  return (
    <div className="auth-wrap">
      <div className="card" style={{ maxWidth: 420, textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>✓</div>
        <div className="h1" style={{ marginBottom: 8 }}>Thank you!</div>
        <p className="sub">Your payment was successful and your order is confirmed. A receipt has been sent to your email.</p>
        <Link className="btn mt" href="/" style={{ marginTop: 18, display: 'inline-block' }}>Done</Link>
      </div>
    </div>
  );
}

export default function Success() {
  return <Suspense fallback={<div className="container section">Loading…</div>}><SuccessInner /></Suspense>;
}
