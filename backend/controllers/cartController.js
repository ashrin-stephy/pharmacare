import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import Medicine from '../models/medicineModel.js';

const getCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.medicine');
  res.json({ cart: user.cart || [] });
});

const updateCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { medicineId, quantity } = req.body;
  const medicine = await Medicine.findById(medicineId);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }

  user.cart = user.cart || [];
  const itemIndex = user.cart.findIndex((item) => item.medicine.toString() === medicineId);
  if (itemIndex >= 0) {
    user.cart[itemIndex].quantity = Number(quantity);
  } else {
    user.cart.push({ medicine: medicineId, quantity: Number(quantity) });
  }

  await user.save();
  res.json({ cart: user.cart });
});

const removeCartItem = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.cart = user.cart.filter((item) => item.medicine.toString() !== req.params.id);
  await user.save();
  res.json({ cart: user.cart });
});

export { getCart, updateCart, removeCartItem };
