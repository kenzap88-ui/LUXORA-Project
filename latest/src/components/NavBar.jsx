
// import React, { useContext, useEffect, useState } from "react";
// import "./navBar.css";
// import { Link } from "react-router-dom";
// import { FaHeart, FaShoppingCart } from "react-icons/fa";
// import { CartContext } from "../context/CartContext";
// import { WishlistContext } from "../context/WishlistContext";
// import { toast } from "react-toastify";

// function Navbar() {
//   const { cartCount } = useContext(CartContext);
//   const { wishlist } = useContext(WishlistContext);

//   const [user, setUser] = useState(
//     localStorage.getItem("currentUser")
//   );

//   // ⭐ update when login/logout happens
//   useEffect(() => {
//     const updateUser = () => {
//       setUser(localStorage.getItem("currentUser"));
//     };

//     window.addEventListener("userChanged", updateUser);

//     return () =>
//       window.removeEventListener("userChanged", updateUser);
//   }, []);

//   // ⭐ logout
//   const handleLogout = () => {
//     localStorage.removeItem("currentUser");
//     window.dispatchEvent(new Event("userChanged"));

//     toast.success("Logged out successfully 👋", {
//       position: "top-center",
//       autoClose: 2000,
//     });

//     window.location.href = "/login";
//   };

//   return (
//     <div className="navbar-wrapper">
//       <nav className="navbar">

//         {/* LOGO */}
//        <div className="logo">
 
//   <h2 >LUXORA</h2>
// </div>

//         {/* NORMAL LINKS */}
//         <ul className="nav-links">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/products">Products</Link></li>
//           <li><Link to="/about">About</Link></li>
//           <li><Link to="/orders">My Orders</Link></li>
//         </ul>

//         {/* RIGHT SIDE */}
//         <div className="nav-right">

//           {/* LOGIN / LOGOUT BUTTON */}
//           {user ? (
//             <button className="login-btn" onClick={handleLogout}>
//               Logout
//             </button>
//           ) : (
//             <Link to="/login">
//               <button className="login-btn">
//                 Login / Register
//               </button>
//             </Link>
//           )}

//           {/* WISHLIST */}
//           <Link to="/wishlist" className="icon-wrapper">
//             <FaHeart className="icon" />
//             {wishlist.length > 0 &&
//               <span className="badge">{wishlist.length}</span>
//             }
//           </Link>

//           {/* CART */}
//           <Link to="/cart" className="icon-wrapper">
//             <FaShoppingCart className="icon" />
//             {cartCount > 0 &&
//               <span className="badge">{cartCount}</span>
//             }
//           </Link>

//         </div>

//       </nav>
//     </div>
//   );
// }

// export default Navbar;



import React, { useContext, useEffect, useState } from "react";
import "./navBar.css";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";

function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [user, setUser] = useState(
    localStorage.getItem("currentUser")
  );

  // ⭐ mobile menu state
  const [menuOpen, setMenuOpen] = useState(false);

  // ⭐ update when login/logout happens
  useEffect(() => {
    const updateUser = () => {
      setUser(localStorage.getItem("currentUser"));
    };

    window.addEventListener("userChanged", updateUser);

    return () =>
      window.removeEventListener("userChanged", updateUser);
  }, []);

  // ⭐ logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("userChanged"));

    toast.success("Logged out successfully 👋", {
      position: "top-center",
      autoClose: 2000,
    });

    window.location.href = "/login";
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">

        {/* LOGO */}
        <div className="logo">
          <h2>LUXORA</h2>
        </div>

        {/* ⭐ MOBILE MENU BUTTON */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* NORMAL LINKS */}
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/orders">My Orders</Link></li>
        </ul>

        {/* RIGHT SIDE */}
        <div className="nav-right">

          {/* LOGIN / LOGOUT BUTTON */}
          {user ? (
            <button className="login-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="login-btn">
                Login / Register
              </button>
            </Link>
          )}

          {/* WISHLIST */}
          <Link to="/wishlist" className="icon-wrapper">
            <FaHeart className="icon" />
            {wishlist.length > 0 &&
              <span className="badge">{wishlist.length}</span>
            }
          </Link>

          {/* CART */}
          <Link to="/cart" className="icon-wrapper">
            <FaShoppingCart className="icon" />
            {cartCount > 0 &&
              <span className="badge">{cartCount}</span>
            }
          </Link>

        </div>

      </nav>
    </div>
  );
}

export default Navbar;