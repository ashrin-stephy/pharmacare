import express from 'express';
import { createOrder, getOrders, getUserOrders, getOrderById, updateOrderStatus, cancelOrder, deleteOrder, getAnalytics } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.route('/').post(protect, createOrder).get(protect, admin, getOrders);
router.get('/analytics', protect, admin, getAnalytics);
router.get('/mine', protect, getUserOrders);
router.put('/:id/cancel', protect, cancelOrder);
router.route('/:id').get(protect, getOrderById).put(protect, admin, updateOrderStatus).delete(protect, admin, deleteOrder);

export default router;
