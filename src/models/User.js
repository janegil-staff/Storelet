// src/models/User.js
// A person. Can own one or more Stores (their webstores).
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true, trim: true },
}, { timestamps: true });

userSchema.methods.toJSON = function () {
  const o = this.toObject(); delete o.passwordHash; return o;
};

export default mongoose.models.User || mongoose.model('User', userSchema);
