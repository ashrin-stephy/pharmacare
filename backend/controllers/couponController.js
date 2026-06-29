import asyncHandler from 'express-async-handler';
import Coupon from '../models/couponModel.js';

const createCoupon = asyncHandler(async (req, res) => {
  const { code, discountPercent, maxDiscount, minOrderAmount, expiresAt } = req.body;
  const coupon = await Coupon.create({ code, discountPercent, maxDiscount, minOrderAmount, expiresAt });
  res.status(201).json(coupon);
});

const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({ active: true });
  res.json(coupons);
});

const validateCoupon = asyncHandler(async (req, res) => {
  const { code, total } = req.body;
  const coupon = await Coupon.findOne({ code, active: true });
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }
  if (new Date(coupon.expiresAt) < new Date()) {
    res.status(400);
    throw new Error('Coupon expired');
  }
  if (total < coupon.minOrderAmount) {
    res.status(400);
    throw new Error('Order value too low for coupon');
  }

  const discount = Math.min((total * coupon.discountPercent) / 100, coupon.maxDiscount);
  res.json({ code: coupon.code, discount, totalAfterDiscount: total - discount });
});

export { createCoupon, getCoupons, validateCoupon };
