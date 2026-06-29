import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Medicine from './models/medicineModel.js';
import { medicines } from './data/seedData.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Medicine.deleteMany();
    await Medicine.insertMany(medicines);
    console.log('Seed data imported successfully');
    process.exit();
  } catch (error) {
    console.error(`Seed import failed: ${error.message}`);
    process.exit(1);
  }
};

importData();
