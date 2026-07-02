// src/app/api/stores/route.js
import { handle, requireUser } from '../../../lib/context.js';
import Store from '../../../models/Store.js';

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    + '-' + Math.random().toString(36).slice(2, 6);
}

export const GET = handle(async () => {
  const user = await requireUser();
  const stores = await Store.find({ owner: user._id }).sort({ createdAt: -1 });
  return Response.json({ stores });
});

export const POST = handle(async (req) => {
  const user = await requireUser();
  const { name, tagline, currency, accent } = await req.json();
  if (!name) return Response.json({ error: 'store name required' }, { status: 400 });
  const store = await Store.create({
    owner: user._id, name, slug: slugify(name),
    tagline: tagline || '', currency: (currency || 'usd').toLowerCase(),
    accent: accent || '#4f46e5',
  });
  return Response.json({ store }, { status: 201 });
});
