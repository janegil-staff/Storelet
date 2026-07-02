// src/app/api/auth/login/route.js
import { cookies } from 'next/headers';
import connectDB from '../../../../lib/db.js';
import { verifyPassword, signToken, ACCESS_COOKIE } from '../../../../lib/auth.js';
import { handle } from '../../../../lib/context.js';
import User from '../../../../models/User.js';

export const POST = handle(async (req) => {
  await connectDB();
  const { email, password } = await req.json();
  if (!email || !password) return Response.json({ error: 'email and password required' }, { status: 400 });
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await verifyPassword(password, user.passwordHash))) return Response.json({ error: 'invalid credentials' }, { status: 401 });
  const store = await cookies();
  store.set(ACCESS_COOKIE, signToken(user._id), { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 604800 });
  return Response.json({ user });
});
