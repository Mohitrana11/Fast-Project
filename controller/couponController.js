const asyncHandler = require("express-async-handler");
const Coupon = require("../model/Coupon");

exports.createCoupon = asyncHandler(async (req, res) => {
  const { code, amount } = req.body;
  const coupon = await Coupon.create({ code, amount });
  res.status(201).json({ success: true, coupon });
});

exports.applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code });
  if (!coupon)
    return res
      .status(404)
      .json({ success: false, message: "Coupon not found" });
  res.json({ success: true, amount: coupon.amount, code: coupon.code });
});

exports.getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find();
  res.json({ success: true, count: coupons.length, coupons });
});
