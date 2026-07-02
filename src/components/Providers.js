// src/components/Providers.js
'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { DICT, LANGS, detectLang } from '../lib/i18n.js';

const Ctx = createContext(null);

export function Providers({ children }) {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const [ready, setReady] = useState(false);

  // On mount: restore saved prefs, else auto-detect language and system theme.
  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || detectLang();
    const savedTheme = localStorage.getItem('theme')
      || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setLang(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    setReady(true);
  }, []);

  function changeLang(l) { setLang(l); localStorage.setItem('lang', l); }
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  }

  function t(key) {
    const entry = DICT[key];
    if (!entry) return key;
    return entry[lang] || entry.en || key;
  }

  return (
    <Ctx.Provider value={{ lang, changeLang, theme, toggleTheme, t, ready }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  // Safe fallback if used outside provider (shouldn't happen).
  if (!ctx) return { lang: 'en', t: (k) => k, theme: 'light', toggleTheme: () => {}, changeLang: () => {}, ready: true };
  return ctx;
}

// Shared header controls: theme toggle + language picker.
export function Controls() {
  const { lang, changeLang, theme, toggleTheme } = useI18n();
  return (
    <div className="row" style={{ gap: 8 }}>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? '☀' : '☾'}
      </button>
      <select className="lang-select" value={lang} onChange={(e) => changeLang(e.target.value)} aria-label="Language">
        {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    </div>
  );
}
