import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
  name: String,
  price: Number,
  quantity: Number,
  image: String,
  prescriptionRequired: Boolean,
});

const shippingSchema = new mongoose.Schema({
  fullName: String,
  address: String,
  city: String,
  state: String,
  country: String,
  postalCode: String,
  phone: String,
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [orderItemSchema],
  shippingAddress: shippingSchema,
  billingAddress: shippingSchema,
  paymentMethod: String,
  paymentResult: {
    id: String,
    status: String,
    updateTime: String,
    emailAddress: String,
  },
  itemsPrice: Number,
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  status: { type: String, enum: ['Pending','Confirmed','Packed','Shipped','Delivered','Cancelled','Returned'], default: 'Pending' },
  deliveredAt: Date,
  cancelledAt: Date,
  returnedAt: Date,
  invoiceUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Order', orderSchema);
