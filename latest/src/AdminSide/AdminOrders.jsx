

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import "./adminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 5;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await api.get("/orders/admin/all");
    setOrders(res.data);
  };

  const updateStatus = async (id, newStatus) => {
    await api.patch(`/orders/${id}`, {
      status: newStatus,
    });

    fetchOrders();
  };

  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm("Delete this order?");
    if (!confirmDelete) return;

    await api.delete(`/orders/${id}`);

    fetchOrders();
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.userId?.email?.toLowerCase().includes(search.toLowerCase()) ||
      order._id.toString().includes(search)
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const startIndex = (currentPage - 1) * ordersPerPage;
  const endIndex = startIndex + ordersPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  return (
    <div className="admin-orders">
      <div className="orders-top">
        <input
          type="text"
          placeholder="Search by customer or email.."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="orders-search"
        />
      </div>

      <h2>All Orders</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {currentOrders.map((order) => (
            <tr key={order._id}>
              <td>
                <Link to={`/admin/orders/${order._id}`}>{order._id}</Link>
              </td>

              <td>
                {order.userId?.name || order.address?.name || "Customer"}
                <br />
                {order.userId?.email || ""}
              </td>

              <td>
                {order.products.map((item) => (
                  <div key={item.productId} className="order-product-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="order-product-img"
                    />

                    <div>
                      <div className="order-product-name">{item.name}</div>
                      <div className="order-product-qty">Qty: {item.quantity}</div>
                    </div>
                  </div>
                ))}
              </td>

              <td>₹ {order.totalAmount}</td>

              <td>
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleDateString()
                  : "N/A"}
              </td>

              <td>
                <select
                  className={`status-dropdown status-${order.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="in transit">In Transit</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>

              <td>
                <button
                  className="delete-order-btn"
                  onClick={() => deleteOrder(order._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination buttons */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index + 1}
            className={currentPage === index + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminOrders;
