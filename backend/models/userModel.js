import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  label: String,
  street: String,
  city: String,
  state: String,
  country: String,
  postalCode: String,
  phone: String,
});

const userSchema = new mongoose.Schema({
  name: { type:String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  verified: { type: Boolean, default: false },
  photo: { type: String, default: '' },
  phone: { type: String, default: '' },
  addresses: [addressSchema],
  cart: [
    {
      medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
      quantity: { type: Number, default: 1 },
    }
  ],
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' }],
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
