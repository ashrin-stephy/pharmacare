import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { registerUser, loginUser, verifyEmail, forgotPassword, resetPassword, changePassword, updateProfile, uploadProfilePhoto } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/verify-email', verifyEmail);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/change-password', protect, changePassword);
router.put('/profile', protect, updateProfile);
router.post('/profile-photo', protect, upload.single('photo'), uploadProfilePhoto);

export default router;
