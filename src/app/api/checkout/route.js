// src/app/api/checkout/route.js
// PUBLIC checkout. Customer POSTs { slug, items:[{productId, quantity}] }.
// CRITICAL: we NEVER trust prices from the client. We look up each product
// server-side, compute the total from the DB, snapshot it into a pending Order,
// then create a Stripe Checkout Session. The order is only marked paid later by
// the webhook — not by this call returning.

import connectDB from '../../../lib/db.js';
import { handle } from '../../../lib/context.js';
import { getStripe } from '../../../lib/stripe.js';
import Store from '../../../models/Store.js';
import Product from '../../../models/Product.js';
import Order from '../../../models/Order.js';

export const POST = handle(async (req) => {
  await connectDB();
  const { slug, items } = await req.json();
  if (!slug || !Array.isArray(items) || items.length === 0)
    return Response.json({ error: 'slug and items required' }, { status: 400 });

  const store = await Store.findOne({ slug, published: true });
  if (!store) return Response.json({ error: 'store not found' }, { status: 404 });

  // Build order lines from DB prices (never client prices).
  const lines = [];
  let total = 0;
  const stripeLineItems = [];
  for (const item of items) {
    const product = await Product.findOne({ _id: item.productId, store: store._id, active: true });
    if (!product) return Response.json({ error: 'a product is unavailable' }, { status: 400 });
    const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
    lines.push({
      product: product._id,
      titleSnapshot: product.title,
      priceMinorSnapshot: product.priceMinor,
      quantity: qty,
    });
    total += product.priceMinor * qty;
    stripeLineItems.push({
      price_data: {
        currency: store.currency,
        product_data: { name: product.title },
        unit_amount: product.priceMinor,
      },
      quantity: qty,
    });
  }

  const order = await Order.create({
    store: store._id, lines, totalMinor: total, currency: store.currency,
    paymentStatus: 'pending',
  });

  const origin = req.headers.get('origin') || process.env.APP_URL || 'http://localhost:3000';
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: stripeLineItems,
    success_url: `${origin}/checkout/success?order=${order._id}`,
    cancel_url: `${origin}/store/${slug}`,
    metadata: { orderId: String(order._id), storeId: String(store._id) },
  });

  order.stripeSessionId = session.id;
  await order.save();

  return Response.json({ url: session.url });
});
