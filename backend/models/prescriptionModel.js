import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Verified', 'Rejected'], default: 'Pending' },
  notes: String,
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Prescription', prescriptionSchema);
