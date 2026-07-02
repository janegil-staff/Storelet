// src/app/api/stores/[storeId]/products/route.js
// Owner-only product management. Every query scoped to the store the caller owns.
import { handle, requireStore } from '../../../../../lib/context.js';
import Product from '../../../../../models/Product.js';

export const GET = handle(async (_req, { params }) => {
  const { storeId } = await params;
  const { scope } = await requireStore(storeId);
  const products = await Product.find(scope).sort({ createdAt: -1 });
  return Response.json({ products });
});

export const POST = handle(async (req, { params }) => {
  const { storeId } = await params;
  const { scope } = await requireStore(storeId);
  const { title, description, priceMajor, stock, imageUrl } = await req.json();
  if (!title) return Response.json({ error: 'title required' }, { status: 400 });
  const priceMinor = Math.round(Number(priceMajor) * 100);
  if (!Number.isFinite(priceMinor) || priceMinor < 0) return Response.json({ error: 'invalid price' }, { status: 400 });
  const product = await Product.create({
    ...scope, title, description: description || '',
    priceMinor, stock: Math.max(0, parseInt(stock, 10) || 0), imageUrl: imageUrl || '',
  });
  return Response.json({ product }, { status: 201 });
});
