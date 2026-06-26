// 

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./debug.css";

function DebugStorage() {
  const [users, setUsers] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [currentUser, setCurrentUser] = useState("");

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
    setCurrentUser(localStorage.getItem("currentUser") || "None");
  }, []);

  const clearOrders = () => {
    localStorage.removeItem("orders");
    setOrders([]);
  };

  // ================= MOVE USERS TO DB =================
  const moveUsersToDB = async () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length === 0) {
      alert("No users in localStorage");
      return;
    }

    for (let u of users) {
      await axios.post("http://localhost:3001/users", u);
    }

    alert("Users moved to db.json 🎉");
  };

  // ================= MOVE ORDERS TO DB =================
  const moveOrdersToDB = async () => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (orders.length === 0) {
      alert("No orders in localStorage");
      return;
    }

    for (let o of orders) {
      await axios.post("http://localhost:3001/orders", o);
    }

    alert("Orders moved to db.json 🎉");
  };

  return (
    <div className="debug-container">
      <h1>Debug Storage Page</h1>

      <button className="clear-btn" onClick={clearOrders}>
        Clear Orders
      </button>

      <button onClick={moveUsersToDB}>
        Move Users to Database
      </button>

      <button onClick={moveOrdersToDB}>
        Move Orders to Database
      </button>

      <div className="debug-box">
        <h2>Current User</h2>
        <p>{currentUser}</p>
      </div>

      <div className="debug-box">
        <h2>Users</h2>
        <pre>{JSON.stringify(users, null, 2)}</pre>
      </div>

      <div className="debug-box">
        <h2>Cart</h2>
        <pre>{JSON.stringify(cart, null, 2)}</pre>
      </div>

      <div className="debug-box">
        <h2>Orders</h2>
        <pre>{JSON.stringify(orders, null, 2)}</pre>
      </div>
    </div>
  );
}

export default DebugStorage;