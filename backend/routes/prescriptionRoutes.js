import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { uploadPrescription, getPrescriptions, verifyPrescription } from '../controllers/prescriptionController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/', protect, upload.single('prescription'), uploadPrescription);
router.get('/', protect, getPrescriptions);
router.put('/:id', protect, admin, verifyPrescription);

export default router;
