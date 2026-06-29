import express from 'express';
import { createCoupon, getCoupons, validateCoupon } from '../controllers/couponController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/', protect, getCoupons);
router.post('/validate', protect, validateCoupon);
router.post('/', protect, admin, createCoupon);

export default router;
