import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import Medicine from "./models/medicineModel.js";
import User from "./models/userModel.js";
import bcrypt from "bcrypt";
import { medicines } from "./data/seedData.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const seedMedicines = async () => {
  try {
    for (const medicine of medicines) {
      await Medicine.updateOne(
        { sku: medicine.sku },
        { $set: medicine },
        { upsert: true }
      );
    }
    console.log('✅ Seeded default medicines');
  } catch (error) {
    console.error('❌ Medicine seeding failed:', error.message);
  }
};

const seedDemoUser = async () => {
  try {
    const existing = await User.findOne({ email: 'demo@pharmacare.com' });
    if (!existing) {
      const password = await bcrypt.hash('demo1234', 10);
      await User.create({ name: 'Demo User', email: 'demo@pharmacare.com', password, verified: true });
      console.log('✅ Seeded demo user: demo@pharmacare.com / demo1234');
    }
  } catch (error) {
    console.error('❌ User seeding failed:', error.message);
  }
};

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(helmet());

app.use(morgan("dev"));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});

app.use(limiter);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 PharmaCare Backend Running Successfully"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

seedMedicines();
seedDemoUser();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});