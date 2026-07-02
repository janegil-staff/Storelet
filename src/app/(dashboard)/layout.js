// src/app/(dashboard)/layout.js
import { redirect } from 'next/navigation';
import { requireUser } from '../../lib/context.js';

export default async function DashboardLayout({ children }) {
  try { await requireUser(); } catch { redirect('/login'); }
  return children;
}
