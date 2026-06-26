// import React from "react";
// import "./Footer.css";
// import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

// function Footer() {
//   return (
//     <footer className="footer">
      
//       <div className="footer-container">
        
//         {/* Brand Section */}
//         <div className="footer-section">
//           <h2 className="footer-logo">LUXORA</h2>
//           <p>
//             Timeless elegance crafted with precision and passion.
//             Discover jewellery that reflects your true brilliance.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div className="footer-section">
//           <h3>Quick Links</h3>
//           <ul>
//             <li>Home</li>
//             <li>Products</li>
//             <li>About</li>
//             <li>My Orders</li>
//           </ul>
//         </div>

//         {/* Customer Service */}
//         <div className="footer-section">
//           <h3>Customer Service</h3>
//           <ul>
//             <li>Contact Us</li>
//             <li>Shipping & Returns</li>
//             <li>FAQs</li>
//             <li>Privacy Policy</li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div className="footer-section">
//           <h3>Contact</h3>
//           <p>Email: support@luxora.com</p>
            

//           <div className="social-icons">
//             <FaInstagram />
//             <FaFacebookF />
//             <FaTwitter />
//           </div>
//         </div>

//       </div>

//       <div className="footer-bottom">
//         © 2026 LUXORA. All Rights Reserved.
//       </div>

//     </footer>
//   );
// }

// export default Footer;
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-section">
          <h2 className="footer-logo">LUXORA</h2>
          <p>
            Timeless elegance crafted with precision and passion.
            Discover jewellery that reflects your true brilliance.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
        <ul>
  <li>
    <Link to="/" className="footer-link">Home</Link>
  </li>
  <li>
    <Link to="/products" className="footer-link">Products</Link>
  </li>
  <li>
    <Link to="/about" className="footer-link">About</Link>
  </li>
  <li>
    <Link to="/orders" className="footer-link">My Orders</Link>
  </li>
</ul>

        </div>

        {/* Customer Service */}
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@luxora.com</p>

          <div className="social-icons">
            <FaInstagram />
            <FaFacebookF />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 LUXORA. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
