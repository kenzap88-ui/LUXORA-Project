

import { useContext } from "react";
import { Link } from "react-router-dom";
import "./cart.css";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2 className="cart-title">My Cart 🛒</h2>

      {/* EMPTY CART */}
      {cart.length === 0 && (
        <p className="empty-cart">Your cart is empty</p>
      )}

      {/* CART ITEMS */}
      {cart.map((item) => (
        <div key={item._id} className="cart-item">

          {/* IMAGE */}
          <div className="cart-image">
            <img src={item.image} alt={item.name} />
          </div>

          {/* INFO */}
          <div className="cart-info">
            <h3>{item.name}</h3>

            <p>
              ₹ {item.price} × {item.quantity}
            </p>

            {/* QUANTITY CONTROL */}
            <div className="qty-buttons">
              <button onClick={() => decreaseQty(item.productId)}>
                -
              </button>

              <span className="qty-number">
                {item.quantity}
              </span>

              <button onClick={() => increaseQty(item.productId)}>
                +
              </button>
            </div>

            {/* REMOVE */}
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.productId)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* SUMMARY */}
      {cart.length > 0 && (
        <div className="cart-summary">
          <h2 className="total-price">
            Total: ₹ {totalPrice}
          </h2>

          <Link to="/checkout" className="checkout-link">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
}

export default Cart;