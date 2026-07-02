// src/models/Product.js
// Belongs to one Store. Price in MINOR units (cents) as an integer — never
// floats for money.
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  priceMinor: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  imageUrl: { type: String, default: '' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', productSchema);
