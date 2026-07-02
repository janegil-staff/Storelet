// src/app/api/stores/[storeId]/products/[productId]/route.js
import { handle, requireStore } from '../../../../../../lib/context.js';
import Product from '../../../../../../models/Product.js';

export const PATCH = handle(async (req, { params }) => {
  const { storeId, productId } = await params;
  const { scope } = await requireStore(storeId);
  const b = await req.json();
  const update = {};
  if (b.title != null) update.title = b.title;
  if (b.description != null) update.description = b.description;
  if (b.priceMajor != null) update.priceMinor = Math.round(Number(b.priceMajor) * 100);
  if (b.stock != null) update.stock = Math.max(0, parseInt(b.stock, 10) || 0);
  if (b.active != null) update.active = !!b.active;
  if (b.imageUrl != null) update.imageUrl = b.imageUrl;
  const product = await Product.findOneAndUpdate({ ...scope, _id: productId }, update, { new: true });
  if (!product) return Response.json({ error: 'product not found' }, { status: 404 });
  return Response.json({ product });
});

export const DELETE = handle(async (_req, { params }) => {
  const { storeId, productId } = await params;
  const { scope } = await requireStore(storeId);
  const r = await Product.findOneAndDelete({ ...scope, _id: productId });
  if (!r) return Response.json({ error: 'product not found' }, { status: 404 });
  return Response.json({ ok: true });
});
