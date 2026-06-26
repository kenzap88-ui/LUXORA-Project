const express = require("express");
const router = express.Router();

const {
  getCart,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

router.get("/",protect, getCart);
router.post("/add", protect, addToCart);
router.post("/increase", protect, increaseQuantity);
router.post("/decrease", protect, decreaseQuantity);
router.post("/remove",protect, removeFromCart);

module.exports = router;