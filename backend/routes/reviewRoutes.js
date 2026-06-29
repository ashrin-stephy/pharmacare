import express from 'express';
import { createReview, getMedicineReviews, deleteReview } from '../controllers/reviewController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/', protect, createReview);
router.get('/:id', getMedicineReviews);
router.delete('/:id', protect, admin, deleteReview);

export default router;
