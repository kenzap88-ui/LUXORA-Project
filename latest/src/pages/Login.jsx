import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./login.css";
import api from "../api/axios";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/users/login", data);
      const { token, user } = res.data;

      if (user.status === "blocked") {
        toast.error("Your account has been blocked by admin");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("currentUser", JSON.stringify(user));

      window.dispatchEvent(new Event("userChanged"));

      toast.success("Login successful!");

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="login-switch">
          New user?{" "}
          <Link to="/register">Please register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
