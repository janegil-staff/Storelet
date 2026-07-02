// src/lib/context.js
// Access control for route handlers.
//   requireUser()            -> who are you? (401)
//   requireStore(storeId)    -> do YOU own this store? (404 to non-owners)
//   handle()                 -> turns thrown HttpError into JSON responses

import { cookies } from 'next/headers';
import connectDB from './db.js';
import { verifyToken, ACCESS_COOKIE } from './auth.js';
import User from '../models/User.js';
import Store from '../models/Store.js';

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export function handle(fn) {
  return async (req, ctx) => {
    try { return await fn(req, ctx); }
    catch (err) {
      if (err instanceof HttpError) return Response.json({ error: err.message }, { status: err.status });
      console.error(err);
      return Response.json({ error: 'internal error' }, { status: 500 });
    }
  };
}

export async function requireUser() {
  await connectDB();
  const store = await cookies();
  const token = store.get(ACCESS_COOKIE)?.value;
  if (!token) throw new HttpError(401, 'not authenticated');
  let payload;
  try { payload = verifyToken(token); } catch { throw new HttpError(401, 'invalid or expired session'); }
  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, 'invalid session');
  return user;
}

// Ownership check: the store must exist AND belong to the caller. Non-owners
// get 404 (we don't reveal the store to people who don't own it).
export async function requireStore(storeId) {
  const user = await requireUser();
  const store = await Store.findOne({ _id: storeId, owner: user._id });
  if (!store) throw new HttpError(404, 'store not found');
  return { user, store, scope: { store: store._id } };
}
