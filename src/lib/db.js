// src/lib/db.js
// Cached Mongoose connection (survives Next hot reload).

import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;
let cached = globalThis._mongoose;
if (!cached) cached = globalThis._mongoose = { conn: null, promise: null };

export default async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!MONGO_URI) throw new Error('MONGO_URI is not set (see .env.local)');
  if (!cached.promise) cached.promise = mongoose.connect(MONGO_URI, { bufferCommands: false });
  cached.conn = await cached.promise;
  return cached.conn;
}
