const mongoose = require("mongoose");
const Wishlist = require("../models/Wishlist");


const getWishlist = async (req, res) => {
  try {
     const userId = new mongoose.Types.ObjectId(req.user.id || req.user._id);
    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId,
        products: [],
      });
    }

    // res.json(wishlist);
    res.json({
  products: wishlist.products,
});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD / TOGGLE wishlist
const toggleWishlist = async (req, res) => {
  try {
    const { productId, name, price, image } = req.body;

 const userId = new mongoose.Types.ObjectId(req.user.id || req.user._id);

    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId,
        products: [],
      });
    }

    const exists = wishlist.products.find(
      (p) => p.productId.toString() === productId
    );

    if (exists) {
      wishlist.products = wishlist.products.filter(
        (p) => p.productId.toString() !== productId
      );
    } else {
      wishlist.products.push({
        productId,
        name,
        price,
        image,
      });
    }

    await wishlist.save();
    res.json({ products: wishlist.products }); 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getWishlist,
  toggleWishlist,
};