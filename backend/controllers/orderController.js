import asyncHandler from 'express-async-handler';
import Order from '../models/orderModel.js';
import Medicine from '../models/medicineModel.js';

const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, billingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    billingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  res.status(201).json(order);
});

const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});

const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json(order);
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = req.body.status || order.status;
  if (order.status === 'Delivered') order.deliveredAt = new Date();
  if (order.status === 'Cancelled') order.cancelledAt = new Date();
  if (order.status === 'Returned') order.returnedAt = new Date();

  await order.save();
  res.json(order);
});

const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to cancel this order');
  }

  if (['Delivered', 'Cancelled', 'Returned'].includes(order.status)) {
    res.status(400);
    throw new Error('Order cannot be cancelled at this stage');
  }

  order.status = 'Cancelled';
  order.cancelledAt = new Date();
  await order.save();

  res.json(order);
});

const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  await order.remove();
  res.json({ message: 'Order removed' });
});

const getAnalytics = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const totalSalesData = await Order.aggregate([{ $group: { _id: null, totalSales: { $sum: '$totalPrice' } } }]);
  const monthlyRevenue = await Order.aggregate([
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$totalPrice' } } },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: 6 },
  ]);
  const customers = await Order.distinct('user');
  const medicines = await Medicine.countDocuments();

  res.json({
    totalOrders,
    totalSales: totalSalesData[0]?.totalSales || 0,
    monthlyRevenue,
    totalCustomers: customers.length,
    totalMedicines: medicines,
  });
});

export { createOrder, getOrders, getUserOrders, getOrderById, updateOrderStatus, cancelOrder, deleteOrder, getAnalytics };
