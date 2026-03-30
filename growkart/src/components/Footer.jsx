import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h2>Garden Valley</h2>
          <p>
            Bringing nature closer to you.  
            Premium plants, seeds & gardening essentials delivered to your door.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><NavLink to="/user">Home</NavLink></li>
            <li><NavLink to="/user">Shop</NavLink></li>
            <li><NavLink to="/login">Logout</NavLink></li>
            <li><NavLink to="/login">Login</NavLink></li>
            <li><NavLink to="/forgotpassword">Forgot Password</NavLink></li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li><NavLink to="/user/category/1">Plants</NavLink></li>
            <li><NavLink to="/user/category/2">Seeds</NavLink></li>
            <li><NavLink to="/user/category/4">Fertilizer</NavLink></li>
            <li><NavLink to="/user/category/5">Sand</NavLink></li>
            <li><NavLink to="/user/category/6">Accessories</NavLink></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📍 India</p>
          <p>📞 +91 845-107-9118</p>
          <p>✉️ support@gardenvalley.com</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Garden Valley. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;