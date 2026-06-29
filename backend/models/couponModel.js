import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  discountPercent: { type: Number, required: true },
  maxDiscount: { type: Number, required: true },
  minOrderAmount: { type: Number, required: true },
  expiresAt: { type: Date, required: true },
  active: { type: Boolean, default: true },
});

export default mongoose.model('Coupon', couponSchema);
