const express = require("express");
const router = express.Router();
const {
  createCoupon,
  applyCoupon,
  getCoupons,
} = require("../controller/couponController");
const { protect, authorize } = require("../middleware/auth");

router.post("/", protect, authorize("admin"), createCoupon);
router.post("/apply", protect, applyCoupon);
router.get("/", protect, authorize("admin"), getCoupons);

module.exports = router;
