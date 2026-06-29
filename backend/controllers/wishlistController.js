import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import Medicine from '../models/medicineModel.js';

const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json({ wishlist: user.wishlist || [] });
});

const addWishlist = asyncHandler(async (req, res) => {
  const { medicineId } = req.body;
  const user = await User.findById(req.user._id);
  const medicine = await Medicine.findById(medicineId);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }

  user.wishlist = user.wishlist || [];
  if (!user.wishlist.includes(medicineId)) {
    user.wishlist.push(medicineId);
  }
  await user.save();
  res.json({ wishlist: user.wishlist });
});

const removeWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.wishlist = user.wishlist.filter((item) => item.toString() !== req.params.id);
  await user.save();
  res.json({ wishlist: user.wishlist });
});

export { getWishlist, addWishlist, removeWishlist };
