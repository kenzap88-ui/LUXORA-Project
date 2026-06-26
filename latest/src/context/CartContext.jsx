

import { createContext, useEffect, useState, useCallback } from "react";
import axios from "../api/axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // ================= FETCH CART =================
  const fetchCart = useCallback(async () => {
    if (!localStorage.getItem("token")) {
      setCart([]);
      return;
    }

    try {
      const { data } = await axios.get("/cart");
      setCart(data.products || []);
    } catch (err) {
      console.log("Cart fetch error:", err);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);


const addToCart = async (product) => {
    if (!localStorage.getItem("token")) {
    return {
      success: false,
      message: "Please login to add items to cart",
    };
  }
  const exists = cart.some(
    (item) => item.productId.toString() === product._id
  );

  if (exists) {
    return {
      success: false,
      message: "Already in cart",
    };
  }

  try {
    await axios.post("/cart/add", {
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    fetchCart();

    return {
      success: true,
      message: "Added to cart",
    };
  } catch (err) {
    return {
      success: false,
      message: "Failed to add to cart",
    };
  }
};

  // ================= REMOVE =================
  const removeFromCart = async (productId) => {
    try {
      await axios.post("/cart/remove", {
        productId,
      });

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= INCREASE =================
  const increaseQty = async (productId) => {
    try {
      await axios.post("/cart/increase",  {productId});
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DECREASE =================
  const decreaseQty = async (productId) => {
    try {
      await axios.post("/cart/decrease", {productId});
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };


const totalPrice = cart.reduce(
  (sum, item) =>
    sum +
    (Number(item.price) || 0) *
    (Number(item.quantity) || 0),
  0
);


const cartCount = cart.length;
// const cartItemsCount = cart.reduce(
//   (total, item) => total + item.quantity,
//   0
// );

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalPrice,
         cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
