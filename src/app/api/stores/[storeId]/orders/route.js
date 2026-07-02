// src/app/api/stores/[storeId]/orders/route.js
import { handle, requireStore } from '../../../../../lib/context.js';
import Order from '../../../../../models/Order.js';

export const GET = handle(async (_req, { params }) => {
  const { storeId } = await params;
  const { scope } = await requireStore(storeId);
  const orders = await Order.find(scope).sort({ createdAt: -1 });
  return Response.json({ orders });
});
