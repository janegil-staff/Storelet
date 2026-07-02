// src/models/Order.js
// An immutable purchase record for one store. Stores a SNAPSHOT of each line
// (title + price at purchase time) so past orders never change if the merchant
// later edits a product. paymentStatus is set by the Stripe webhook, not by the
// checkout call returning.
import mongoose from 'mongoose';

const lineSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  titleSnapshot: { type: String, required: true },
  priceMinorSnapshot: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
  lines: { type: [lineSchema], required: true },
  totalMinor: { type: Number, required: true },
  currency: { type: String, default: 'usd' },
  customerEmail: { type: String, default: '' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending', index: true },
  stripeSessionId: { type: String, index: true },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
