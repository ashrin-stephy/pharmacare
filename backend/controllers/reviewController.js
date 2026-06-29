import asyncHandler from 'express-async-handler';
import Medicine from '../models/medicineModel.js';
import User from '../models/userModel.js';

const createReview = asyncHandler(async (req, res) => {
  const { rating, comment, medicineId } = req.body;
  const medicine = await Medicine.findById(medicineId);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }

  const alreadyReviewed = medicine.reviews.find((review) => review.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this medicine');
  }

  const review = { user: req.user._id, name: req.user.name, rating: Number(rating), comment };
  medicine.reviews.push(review);
  medicine.rating = medicine.reviews.reduce((sum, review) => sum + review.rating, 0) / medicine.reviews.length;
  await medicine.save();

  res.status(201).json({ message: 'Review added' });
});

const getMedicineReviews = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id).populate('reviews.user', 'name');
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }
  res.json(medicine.reviews);
});

const deleteReview = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findOne({ 'reviews._id': req.params.id });
  if (!medicine) {
    res.status(404);
    throw new Error('Review not found');
  }

  const reviewIndex = medicine.reviews.findIndex((review) => review._id.toString() === req.params.id);
  medicine.reviews.splice(reviewIndex, 1);
  medicine.rating = medicine.reviews.length ? medicine.reviews.reduce((sum, review) => sum + review.rating, 0) / medicine.reviews.length : 0;
  await medicine.save();
  res.json({ message: 'Review removed' });
});

export { createReview, getMedicineReviews, deleteReview };
