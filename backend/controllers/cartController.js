const mongoose = require("mongoose");
const Cart = require("../models/Cart");



const getCart = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({
        userId,
        products: [],
      });
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { productId, name, price, image } = req.body;
    const userId = new mongoose.Types.ObjectId(req.user.id);




    let cart = await Cart.findOne({ userId});



    if (!cart) {
      cart = await Cart.create({
        userId,
        products: [],
      });
    }

    const item = cart.products.find(
      (p) => p.productId.toString() === productId
    );

    if (item) {
      return res.json({
        message: "Already in cart",
        cart,
      });
    }

    cart.products.push({
      productId,
      name,
      price,
      image,
      quantity: 1,
    });

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const increaseQuantity = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const cart = await Cart.findOne({ userId});

    const item = cart.products.find(
      (p) => p.productId.toString() === productId
    );

     if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }



    if (!item)
      return res.status(404).json({ message: "Item not found" });

    
    item.quantity += 1;

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const decreaseQuantity = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.products.find(
      (p) => p.productId.toString() === productId
    );

    if (!item)
      return res.status(404).json({ message: "Item not found" });

    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart.products = cart.products.filter(
        (p) => p.productId.toString() !== productId
      );
    }

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// const removeFromCart = async (req, res) => {
//   try {
//     const { productId } = req.body;

//     const cart = await Cart.findOne({ userId: req.user.id });

//     cart.products = cart.products.filter(
//       (p) => p.productId.toString() !== productId
//     );

//     await cart.save();

//     res.json(cart);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
const removeFromCart = async (req, res) => {
  

  try {

    const { productId } = req.body;

    const userId = new mongoose.Types.ObjectId(req.user.id);


    const cart = await Cart.findOne({ userId }); 

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (p) => p.productId && p.productId.toString() !== productId
    );

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log("REMOVE ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
};