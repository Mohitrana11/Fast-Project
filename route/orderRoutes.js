const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
} = require("../controller/orderController");
const { protect, authorize } = require("../middleware/auth");

router.post("/", protect, createOrder);
router.get("/my-orders", protect, getUserOrders);
router.get("/:id", protect, getOrderById);
router.get("/", protect, authorize("admin"), getAllOrders);

module.exports = router;
