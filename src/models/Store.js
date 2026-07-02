// src/models/Store.js
// A merchant's webstore — THE TENANT. Owned by a user. Its `slug` is the
// public URL: yoursite.com/store/<slug>. Its _id is the isolation boundary —
// every product and order is scoped to it, so stores never see each other's data.

import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  tagline: { type: String, default: '' },
  currency: { type: String, default: 'usd', lowercase: true },
  // Simple theme: an accent color the storefront uses. (Room to grow later.)
  accent: { type: String, default: '#4f46e5' },
  published: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Store || mongoose.model('Store', storeSchema);
