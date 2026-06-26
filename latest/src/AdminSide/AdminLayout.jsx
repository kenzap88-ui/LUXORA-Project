
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openSidebar, setOpenSidebar] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="admin-container">
      {/* SIDEBAR */}
      <aside className={`sidebar ${openSidebar ? "show" : ""}`}>
        <h2 className="admin-logo">LUXORA</h2>

        <nav className="admin-nav">
          <Link
            to="/admin"
            className={location.pathname === "/admin" ? "active-link" : ""}
          >
            Dashboard
          </Link>

          <Link
            to="/admin/products"
            className={
              location.pathname.includes("/products") ? "active-link" : ""
            }
          >
            Products
          </Link>

          <Link
            to="/admin/users"
            className={
              location.pathname.includes("/users") ? "active-link" : ""
            }
          >
            Users
          </Link>

          <Link
            to="/admin/orders"
            className={
              location.pathname.includes("/orders") ? "active-link" : ""
            }
          >
            Orders
          </Link>
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="admin-main">
        {/* NAVBAR */}
        <div className="admin-navbar">
          <button
            className="menu-btn"
            onClick={() => setOpenSidebar(!openSidebar)}
          >
            ☰
          </button>

          <h3>ADMIN</h3>

          <button className="admin-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* CONTENT */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;