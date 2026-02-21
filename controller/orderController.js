const asyncHandler = require("express-async-handler");
const Order = require("../model/Order");

exports.createOrder = asyncHandler(async (req, res) => {
  const order = await Order.create({ ...req.body, user: req.user._id });
  res.status(201).json({ success: true, order });
});

exports.getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate(
    "orderItems.productId",
  );
  res.json({ success: true, count: orders.length, orders });
});

exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "orderItems.productId",
  );
  if (!order)
    return res.status(404).json({ success: false, message: "Order not found" });
  res.json({ success: true, order });
});

// Admin: get all orders
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user")
    .populate("orderItems.productId");
  res.json({ success: true, count: orders.length, orders });
});
