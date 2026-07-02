// src/app/api/webhooks/stripe/route.js
// Stripe calls THIS endpoint after a payment. It is the source of truth for
// "did we get paid" — never the checkout call returning. We verify the
// signature (so nobody can fake a paid order), then flip the order to 'paid'.
//
// Note: this route needs the RAW body for signature verification, so we read
// req.text() and do not parse JSON first.

import connectDB from '../../../../lib/db.js';
import { getStripe } from '../../../../lib/stripe.js';
import Order from '../../../../models/Order.js';

export async function POST(req) {
  const stripe = getStripe();
  const sig = req.headers.get('stripe-signature');
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const raw = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, whSecret);
  } catch (err) {
    return Response.json({ error: `webhook signature failed: ${err.message}` }, { status: 400 });
  }

  await connectDB();

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;
    if (orderId) {
      await Order.findByIdAndUpdate(orderId, {
        paymentStatus: 'paid',
        customerEmail: session.customer_details?.email || '',
      });
    }
  }

  if (event.type === 'checkout.session.expired') {
    const orderId = event.data.object.metadata?.orderId;
    if (orderId) await Order.findByIdAndUpdate(orderId, { paymentStatus: 'failed' });
  }

  return Response.json({ received: true });
}
