// src/app/page.js
'use client';
import Link from 'next/link';
import { useI18n, Controls } from '../components/Providers.js';

export default function Landing() {
  const { t } = useI18n();
  return (
    <div>
      <div className="topbar">
        <div className="brand"><span className="brand-mark">S</span>Storelet</div>
        <div className="row">
          <Controls />
          <Link className="btn btn-ghost btn-sm" href="/login">{t('signIn')}</Link>
          <Link className="btn btn-sm" href="/register">{t('openYourShop')}</Link>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 90, paddingBottom: 40, textAlign: 'center' }}>
        <div className="eyebrow">{t('land.eyebrow')}</div>
        <h1 className="display" style={{ fontSize: 60, maxWidth: 760, margin: '0 auto 20px', lineHeight: 1.02 }}>
          {t('land.title1')}<br />{t('land.title2')}
        </h1>
        <p className="sub" style={{ fontSize: 19, maxWidth: 520, margin: '0 auto 32px' }}>
          {t('land.subtitle')}
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link className="btn" href="/register" style={{ fontSize: 16, padding: '15px 30px' }}>{t('openYourShop')}</Link>
          <Link className="btn btn-ghost" href="/login" style={{ fontSize: 16, padding: '15px 24px' }}>{t('signIn')}</Link>
        </div>
      </div>

      <div className="container section">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginTop: 20 }}>
          <div className="card">
            <div className="eyebrow">{t('land.step1')}</div>
            <div className="h2" style={{ marginBottom: 8 }}>{t('land.step1t')}</div>
            <p className="sub">{t('land.step1d')}</p>
          </div>
          <div className="card">
            <div className="eyebrow">{t('land.step2')}</div>
            <div className="h2" style={{ marginBottom: 8 }}>{t('land.step2t')}</div>
            <p className="sub">{t('land.step2d')}</p>
          </div>
          <div className="card">
            <div className="eyebrow">{t('land.step3')}</div>
            <div className="h2" style={{ marginBottom: 8 }}>{t('land.step3t')}</div>
            <p className="sub">{t('land.step3d')}</p>
          </div>
        </div>
      </div>

      <footer className="container" style={{ padding: '40px 28px 60px', textAlign: 'center' }}>
        <p className="muted" style={{ fontSize: 13 }}>{t('land.footer')}</p>
      </footer>
    </div>
  );
}
