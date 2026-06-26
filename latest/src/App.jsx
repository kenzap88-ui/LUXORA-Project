

// json-server --watch db.json --port 3001

import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProtectedRoute from "./components/ProtectedRoutes";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";

import AdminLayout from "./AdminSide/AdminLayout";
import AdminProducts from "./AdminSide/AdminProducts";
import AdminDashboard from "./AdminSide/AdminDashboard";
import AdminUsers from "./AdminSide/AdminUsers";
import AdminOrders from "./AdminSide/AdminOrders";
import EditProduct from "./AdminSide/EditProduct";
import AdminOrderDetails from "./AdminSide/AdminOrderDetails";
import AdminRoute from "./AdminSide/AdminRoutes";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import DebugStorage from "./pages/Debug";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

function App() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname.startsWith("/admin");

  return (
    <CartProvider>
      <WishlistProvider>

        {!hideLayout && <Navbar />}

        <ToastContainer
          position="top-center"
          autoClose={1000}
          limit={3}
          toastStyle={{
            background: "#fff8f0",
            color: "#b08968",
            fontWeight: "bold",
            fontFamily: "Segoe UI, sans-serif",
            borderRadius: "10px",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.15)"
          }}
        />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
  path="/cart"
  element={
    <ProtectedRoute>
      <Cart />
    </ProtectedRoute>
  }
/>

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/debug" element={<DebugStorage />} />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<AdminOrderDetails />} />
            <Route path="edit-product/:id" element={<EditProduct />} />
          </Route>

          <Route path="*" element={<h1>Page Not Found</h1>} />

        </Routes>

        {!hideLayout && <Footer />}

      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
