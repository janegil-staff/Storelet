// src/components/ImageUploader.js
'use client';
import { useState, useRef } from 'react';
import { api } from '../lib/api.js';
import { useI18n } from './Providers.js';

// Reusable image uploader (product images now; logos/banners later via `label`).
// Flow: pick file -> ask our server to sign -> upload directly to Cloudinary
// -> hand the secure URL back to the parent via onUploaded.
export default function ImageUploader({ value, onUploaded, label }) {
  const { t } = useI18n();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError(t('upload.notImage')); return; }
    if (file.size > 10 * 1024 * 1024) { setError(t('upload.tooBig')); return; }

    setBusy(true); setError('');
    try {
      // 1) Get a signature from our server.
      const sig = await api('/api/upload-signature', { method: 'POST' });

      // 2) Upload straight to Cloudinary with the signed params.
      const form = new FormData();
      form.append('file', file);
      form.append('api_key', sig.apiKey);
      form.append('timestamp', sig.timestamp);
      form.append('signature', sig.signature);
      form.append('folder', sig.folder);

      const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok || !data.secure_url) {
        throw new Error(data.error?.message || 'upload failed');
      }
      onUploaded(data.secure_url);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--ink-soft)', marginBottom: 7 }}>{label}</label>}
      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
        <div
          onClick={() => !busy && inputRef.current?.click()}
          style={{
            width: 88, height: 88, borderRadius: 'var(--radius-sm)', flexShrink: 0,
            border: '1px dashed var(--line)', background: value ? `var(--paper-2) center/cover no-repeat` : 'var(--paper)',
            backgroundImage: value ? `url(${value})` : 'none',
            cursor: busy ? 'wait' : 'pointer', display: 'grid', placeItems: 'center',
            color: 'var(--ink-faint)', fontSize: 22, overflow: 'hidden',
          }}
        >
          {busy ? '…' : (!value && '+')}
        </div>
        <div style={{ flex: 1 }}>
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => inputRef.current?.click()}>
            {busy ? t('upload.uploading') : value ? t('upload.replace') : t('upload.choose')}
          </button>
          {value && (
            <button type="button" className="btn btn-ghost btn-sm" style={{ marginLeft: 8 }} onClick={() => onUploaded('')}>
              {t('upload.remove')}
            </button>
          )}
          <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>{t('upload.hint')}</p>
          {error && <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 4 }}>{error}</p>}
        </div>
      </div>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
    </div>
  );
}
