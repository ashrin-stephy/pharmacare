import express from 'express';
import { getCart, updateCart, removeCartItem } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/', protect, getCart);
router.post('/', protect, updateCart);
router.delete('/:id', protect, removeCartItem);

export default router;
