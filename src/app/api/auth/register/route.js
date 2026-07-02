// src/app/api/auth/register/route.js
import { cookies } from 'next/headers';
import connectDB from '../../../../lib/db.js';
import { hashPassword, signToken, ACCESS_COOKIE } from '../../../../lib/auth.js';
import { handle } from '../../../../lib/context.js';
import User from '../../../../models/User.js';

export const POST = handle(async (req) => {
  await connectDB();
  const { email, password, name } = await req.json();
  if (!email || !password || !name) return Response.json({ error: 'email, password, name required' }, { status: 400 });
  if (password.length < 8) return Response.json({ error: 'password must be at least 8 characters' }, { status: 400 });
  if (await User.findOne({ email: email.toLowerCase() })) return Response.json({ error: 'email already registered' }, { status: 409 });

  const user = await User.create({ email, name, passwordHash: await hashPassword(password) });
  const store = await cookies();
  store.set(ACCESS_COOKIE, signToken(user._id), { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 604800 });
  return Response.json({ user }, { status: 201 });
});
