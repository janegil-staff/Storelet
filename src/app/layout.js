// src/app/layout.js
import './globals.css';
import { Providers } from '../components/Providers.js';

export const metadata = {
  title: 'Storelet — open your own shop',
  description: 'Name your shop, list what you make, share one link. Customers browse and pay; you get the order.',
};

// Set theme before paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
