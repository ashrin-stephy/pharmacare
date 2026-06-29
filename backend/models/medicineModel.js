import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  url: String,
  publicId: String,
});

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  rating: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now },
});

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  manufacturer: String,
  category: { type: String, required: true },
  subcategory: String,
  composition: String,
  strength: String,
  dosageForm: String,
  description: String,
  uses: String,
  benefits: String,
  sideEffects: String,
  precautions: String,
  directions: String,
  storageInstructions: String,
  prescriptionRequired: { type: Boolean, default: false },
  expiryDate: Date,
  batchNumber: String,
  stockQuantity: { type: Number, default: 0 },
  availableQuantity: { type: Number, default: 0 },
  price: { type: Number, required: true },
  discountPrice: Number,
  gst: Number,
  sku: String,
  rating: { type: Number, default: 0 },
  reviews: [reviewSchema],
  country: String,
  weight: String,
  dimensions: String,
  barcode: String,
  featured: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  newArrival: { type: Boolean, default: false },
  image: imageSchema,
  gallery: [imageSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Medicine', medicineSchema);
