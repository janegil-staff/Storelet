// src/app/api/auth/me/route.js
import { cookies } from 'next/headers';
import { handle, requireUser } from '../../../../lib/context.js';
import { ACCESS_COOKIE } from '../../../../lib/auth.js';
import Store from '../../../../models/Store.js';

export const GET = handle(async () => {
  const user = await requireUser();
  const stores = await Store.find({ owner: user._id }).sort({ createdAt: -1 });
  return Response.json({ user, stores });
});

export const DELETE = handle(async () => {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  return Response.json({ ok: true });
});
