import express from 'express';
import { createMedicine, getMedicines, getMedicineById, updateMedicine, deleteMedicine, getCategories } from '../controllers/medicineController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.route('/').get(getMedicines).post(protect, admin, createMedicine);
router.get('/categories', getCategories);
router.route('/:id').get(getMedicineById).put(protect, admin, updateMedicine).delete(protect, admin, deleteMedicine);

export default router;
