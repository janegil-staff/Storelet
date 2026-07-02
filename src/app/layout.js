// src/app/layout.js
import './globals.css';

export const metadata = {
  title: 'Storelet — open your own shop',
  description: 'Name your shop, list what you make, share one link. Customers browse and pay; you get the order.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
