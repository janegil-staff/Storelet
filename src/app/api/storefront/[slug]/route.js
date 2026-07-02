// src/app/api/storefront/[slug]/route.js
// PUBLIC — no auth. Returns a published store and its active products by slug.
// This is what the customer-facing storefront page fetches.
import connectDB from '../../../../lib/db.js';
import { handle } from '../../../../lib/context.js';
import Store from '../../../../models/Store.js';
import Product from '../../../../models/Product.js';

export const GET = handle(async (_req, { params }) => {
  await connectDB();
  const { slug } = await params;
  const store = await Store.findOne({ slug, published: true });
  if (!store) return Response.json({ error: 'store not found' }, { status: 404 });
  const products = await Product.find({ store: store._id, active: true }).sort({ createdAt: -1 });
  return Response.json({ store, products });
});
