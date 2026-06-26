
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./checkout.css";

function Checkout() {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });

  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  // ================= INPUT HANDLERS =================
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePaymentChange = (e) => {
    setPaymentDetails((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ================= VALIDATION =================
  const validate = () => {
    const err = {};

    if (!form.name.trim()) err.name = "Name required";
    if (!/^[0-9]{10}$/.test(form.phone)) err.phone = "Enter valid 10-digit number";
    if (!form.address.trim()) err.address = "Address required";
    if (!form.city.trim()) err.city = "City required";

    if (cart.length === 0) err.cart = "Cart is empty";

    if (paymentMethod === "upi" && !paymentDetails.upiId.trim()) {
      err.upiId = "UPI ID required";
    }

    if (paymentMethod === "card") {
      if (!/^[0-9]{16}$/.test(paymentDetails.cardNumber))
        err.cardNumber = "Invalid card number";

      if (!paymentDetails.cardName.trim())
        err.cardName = "Card name required";

      if (!paymentDetails.expiry.trim())
        err.expiry = "Expiry required";

      if (!/^[0-9]{3}$/.test(paymentDetails.cvv))
        err.cvv = "Invalid CVV";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ================= PLACE ORDER =================
  const placeOrder = async () => {
    if (!validate()) {
      toast.error("Fix errors first");
      return;
    }

    try {
      const res = await api.post("/orders", {
        address: form,
        paymentMethod,
      });

      clearCart();

      toast.success("Order placed successfully 🎉");

      setTimeout(() => {
        navigate("/orders");
      }, 500);
    } catch (err) {
      console.log(err);
      toast.error(
        err.response?.data?.message || "Order failed"
      );
    }
  };

  // ================= UI =================
  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {/* ADDRESS */}
      <div className="checkout-box">
        <h3>Shipping Address</h3>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <p className="error">{errors.name}</p>

        <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <p className="error">{errors.phone}</p>

        <input name="address" placeholder="Address" onChange={handleChange} />
        <p className="error">{errors.address}</p>

        <input name="city" placeholder="City" onChange={handleChange} />
        <p className="error">{errors.city}</p>
      </div>

      {/* PAYMENT */}
      <div className="checkout-box">
        <h3>Payment Method</h3>

        <label>
          <input
            type="radio"
            checked={paymentMethod === "cod"}
            onChange={() => setPaymentMethod("cod")}
          />
          Cash on Delivery
        </label>

        {paymentMethod === "cod" && (
          <p className="info">Pay when product is delivered</p>
        )}

        <label>
          <input
            type="radio"
            checked={paymentMethod === "upi"}
            onChange={() => setPaymentMethod("upi")}
          />
          UPI
        </label>

        {paymentMethod === "upi" && (
          <>
            <input
              name="upiId"
              placeholder="UPI ID"
              onChange={handlePaymentChange}
            />
            <p className="error">{errors.upiId}</p>
          </>
        )}

        <label>
          <input
            type="radio"
            checked={paymentMethod === "card"}
            onChange={() => setPaymentMethod("card")}
          />
          Card
        </label>

        {paymentMethod === "card" && (
          <>
            <input
              name="cardNumber"
              placeholder="Card Number"
              onChange={handlePaymentChange}
            />
            <p className="error">{errors.cardNumber}</p>

            <input
              name="cardName"
              placeholder="Name on Card"
              onChange={handlePaymentChange}
            />
            <p className="error">{errors.cardName}</p>

            <input
              name="expiry"
              placeholder="MM/YY"
              onChange={handlePaymentChange}
            />
            <p className="error">{errors.expiry}</p>

            <input
              name="cvv"
              type="password"
              placeholder="CVV"
              onChange={handlePaymentChange}
            />
            <p className="error">{errors.cvv}</p>
          </>
        )}
      </div>

      {/* SUMMARY */}
      <div className="checkout-box">
        <h3>Total: ₹ {totalPrice}</h3>

        <button onClick={placeOrder}>
          Place Order
        </button>

        <p className="error">{errors.cart}</p>
      </div>
    </div>
  );
}

export default Checkout;