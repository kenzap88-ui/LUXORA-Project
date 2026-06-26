
import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">My Wishlist</h2>

      {wishlist.length === 0 && (
        <p className="empty-text">Your wishlist is empty</p>
      )}

      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div className="wishlist-card" key={item.productId}>
            <img
              src={item.image}
              alt={item.name}
              className="wishlist-image"
            />

            <div className="wishlist-details">
              <h4>{item.name}</h4>
              <p className="price">₹ {item.price}</p>

              <button
                className="remove-btn"
                // 
                onClick={() => {
  toggleWishlist({ _id: item.productId, name: item.name, price: item.price, image: item.image });
  // toast.info("Wishlist updated 💖");
}}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
