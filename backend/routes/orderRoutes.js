const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// CREATE ORDER (CHECKOUT)
router.post("/", protect, createOrder);

// GET MY ORDERS
router.get("/", protect, getMyOrders);
// router.get("/admin/all",protect, getAllOrders);
router.get("/:id",protect,getOrderById);
router.patch("/:id",protect, updateOrderStatus);
router.delete("/:id",protect, deleteOrder);


module.exports = router;
