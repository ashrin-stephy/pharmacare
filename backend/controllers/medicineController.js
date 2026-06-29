import asyncHandler from 'express-async-handler';
import Medicine from '../models/medicineModel.js';

const createMedicine = asyncHandler(async (req, res) => {
  const data = req.body;
  const medicine = new Medicine({ ...data, image: { url: req.body.imageUrl } });
  await medicine.save();
  res.status(201).json(medicine);
});

const getMedicines = asyncHandler(async (req, res) => {
  const { search, category, minPrice, maxPrice, rating, prescription, sort, page = 1 } = req.query;
  const pageSize = 12;
  const filter = {};

  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { brand: new RegExp(search, 'i') },
      { manufacturer: new RegExp(search, 'i') },
      { composition: new RegExp(search, 'i') },
      { uses: new RegExp(search, 'i') },
    ];
  }
  if (category) filter.category = category;
  if (rating) filter.rating = { $gte: Number(rating) };
  if (prescription === 'true' || prescription === 'false') {
    filter.prescriptionRequired = prescription === 'true';
  }
  if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
  if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };

  const sortOption = {
    newest: { createdAt: -1 },
    low: { price: 1 },
    high: { price: -1 },
    top: { rating: -1 },
    popular: { featured: -1 },
  }[sort] || { createdAt: -1 };

  const total = await Medicine.countDocuments(filter);
  const medicines = await Medicine.find(filter)
    .sort(sortOption)
    .skip((page - 1) * pageSize)
    .limit(pageSize);

  res.json({ medicines, page: Number(page), pages: Math.ceil(total / pageSize), total });
});

const getMedicineById = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id).populate('reviews.user', 'name');
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }
  const related = await Medicine.find({ category: medicine.category, _id: { $ne: medicine._id } }).limit(6);
  res.json({ medicine, related });
});

const updateMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }

  Object.assign(medicine, req.body);
  if (req.body.imageUrl) {
    medicine.image = { url: req.body.imageUrl };
  }
  await medicine.save();
  res.json(medicine);
});

const deleteMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }
  await medicine.remove();
  res.json({ message: 'Medicine deleted' });
});

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Medicine.distinct('category');
  res.json({ categories });
});

export { createMedicine, getMedicines, getMedicineById, updateMedicine, deleteMedicine, getCategories };
