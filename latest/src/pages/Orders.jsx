

import { useEffect, useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import "./orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH ORDERS =================
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const { data } = await api.get("/orders");

        setOrders(data || []);
      } catch (err) {
        console.log(err);
        toast.error(
          err.response?.data?.message || "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // ================= LOADING =================
  if (loading) {
    return <h2 className="orders-status">Loading orders...</h2>;
  }

  // ================= EMPTY STATE =================
  if (!orders.length) {
    return (
      <h2 className="orders-status">
        No orders found 🛒
      </h2>
    );
  }

  

  // ================= UI =================
  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div key={order._id} className="order-card">

          {/* ORDER HEADER */}
          <div className="order-header">
            <p>
              <strong>Order ID:</strong> {order._id}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className="status">
                {order.status}
              </span>
            </p>
            <p>
              <strong>Total:</strong> ₹ {order.totalAmount}
            </p>
          </div>

          {/* ADDRESS */}
          <div className="order-address">
            <p>
              <strong>Deliver To:</strong>{" "}
              {order.address?.name}, {order.address?.phone}
            </p>
            <p>
              {order.address?.address}, {order.address?.city}
            </p>
          </div>

          {/* PRODUCTS */}
          <div className="order-products">
            {order.products.map((item) => (
              <div
                key={item.productId}
                className="order-item"
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>
                  <p>
                    ₹ {item.price} × {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}

export default Orders;   