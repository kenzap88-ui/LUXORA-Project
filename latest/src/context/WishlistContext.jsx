

import { createContext, useEffect, useState, useCallback } from "react";
import api from "../api/axios";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  // FETCH wishlist
  const fetchWishlist = useCallback(async () => {
    try {
      const { data } = await api.get("/wishlist");
      // setWishlist(data.products || []);
      setWishlist([...data.products]);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  // TOGGLE wishlist
  // const toggleWishlist = async (product) => {
  //   try {
  //     const { data } = await api.post("/wishlist/toggle", {
  //       productId: product._id,
  //       name: product.name,
  //       price: product.price,
  //       image: product.image,
  //     });

  //     setWishlist(data.products);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  const toggleWishlist = async (product) => {
  try {
    const { data } = await api.post("/wishlist/toggle", {
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    setWishlist([...data.products]);
  } catch (err) {
    console.log(err);
  }
};

  const isInWishlist = (id) =>
    wishlist.some((item) => item.productId === id);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}