// src/lib/auth.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'dev-secret-change-me';
export const ACCESS_COOKIE = 'shop_token';

export async function hashPassword(p) { return bcrypt.hash(p, 10); }
export async function verifyPassword(p, h) { return bcrypt.compare(p, h); }
export function signToken(userId) { return jwt.sign({ sub: String(userId) }, ACCESS_SECRET, { expiresIn: '7d' }); }
export function verifyToken(t) { return jwt.verify(t, ACCESS_SECRET); }
