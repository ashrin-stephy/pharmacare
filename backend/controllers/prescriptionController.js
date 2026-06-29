import asyncHandler from 'express-async-handler';
import Prescription from '../models/prescriptionModel.js';
import User from '../models/userModel.js';
import Medicine from '../models/medicineModel.js';

const uploadPrescription = asyncHandler(async (req, res) => {
  const { medicineId } = req.body;
  const medicine = await Medicine.findById(medicineId);
  if (!medicine) {
    res.status(404);
    throw new Error('Medicine not found');
  }

  const prescription = await Prescription.create({
    user: req.user._id,
    medicine: medicineId,
    image: req.file?.path,
  });
  res.status(201).json(prescription);
});

const getPrescriptions = asyncHandler(async (req, res) => {
  if (req.user.role === 'admin') {
    const prescriptions = await Prescription.find().populate('user', 'name email').populate('medicine', 'name');
    return res.json(prescriptions);
  }
  const prescriptions = await Prescription.find({ user: req.user._id }).populate('medicine', 'name');
  res.json(prescriptions);
});

const verifyPrescription = asyncHandler(async (req, res) => {
  const prescription = await Prescription.findById(req.params.id);
  if (!prescription) {
    res.status(404);
    throw new Error('Prescription not found');
  }

  prescription.status = req.body.status || prescription.status;
  prescription.notes = req.body.notes || prescription.notes;
  await prescription.save();
  res.json(prescription);
});

export { uploadPrescription, getPrescriptions, verifyPrescription };
