// 

// 

import { useEffect, useState } from "react";
import api from "../api/axios";
import "./AdminDashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [users, setUsers] = useState([]);

  const PRODUCT_API = "/products";
  const ORDER_API = "/orders/admin/all";
  const USER_API = "/users";

  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchUsers();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get(PRODUCT_API);
    setProducts(res.data.products || res.data);
  };

  const fetchOrders = async () => {
    const res = await api.get(ORDER_API);
    const data = res.data;

    setOrders(data);

    calculateTopProducts(data);
    calculateSalesData(data);
  };

  const fetchUsers = async () => {
    const res = await api.get(USER_API);
    setUsers(res.data);
  };

  useEffect(() => {
    if (orders.length && products.length) {
      calculateTopProducts(orders);
    }
  }, [orders, products]);

  const calculateSalesData = (ordersData) => {
    const salesMap = {};

    ordersData.forEach((order) => {
      const date = new Date(order.createdAt).toLocaleDateString();

      if (salesMap[date]) {
        salesMap[date] += order.totalAmount;
      } else {
        salesMap[date] = order.totalAmount;
      }
    });

    const formattedData = Object.keys(salesMap)
      .map((date) => ({
        date,
        sales: salesMap[date],
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    setSalesData(formattedData);
  };

  const calculateTopProducts = (ordersData) => {
    const productMap = {};

    ordersData.forEach((order) => {
      order.products.forEach((item) => {
        const productId = item.productId?.toString();

        if (productMap[productId]) {
          productMap[productId].quantity += item.quantity;
        } else {
          const productInfo = products.find((p) => p._id === productId);

          productMap[productId] = {
            name: item.name,
            quantity: item.quantity,
            image: productInfo ? productInfo.image : "",
          };
        }
      });
    });

    const sortedProducts = Object.values(productMap)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 4);

    setTopProducts(sortedProducts);
  };

  const totalUsers = users.length;

  // ================= DASHBOARD STATS =================
  const totalProducts = products.length;
  const totalOrders = orders.length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status === "delivered")
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const lowStock = products.filter((p) => p.stock < 5).length;

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {/* ===== STAT CARDS ===== */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>

        <div className="card">
          <h3>Delivered Orders</h3>
          <p>{deliveredOrders}</p>
        </div>

        <div className="card">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue}</p>
        </div>

        <div className="card">
          <h3>Low Stock Items</h3>
          <p>{lowStock}</p>
        </div>

        <div className="card">
          <h3>Total Users</h3>
          <p>{totalUsers}</p>
        </div>
      </div>

      <div className="sales-chart">
        <h3>Sales Overview</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={salesData}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip formatter={(value) => `₹${value}`} />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#b08968"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ===== TOP SELLING PRODUCTS ===== */}
      <div className="top-products">
        <h3>Top Selling Products</h3>

        <table className="top-products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Sold Quantity</th>
            </tr>
          </thead>

          <tbody>
            {topProducts.length === 0 ? (
              <tr>
                <td colSpan="3">No sales yet</td>
              </tr>
            ) : (
              topProducts.map((product, index) => (
                <tr key={index}>
                  <td>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="top-product-img"
                    />
                  </td>

                  <td>{product.name}</td>
                  <td>{product.quantity}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div> 
    </div>
  );
}

export default AdminDashboard;
