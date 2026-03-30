import React from "react";
import { Link } from "react-router-dom";
import "./Index.css";

const Index = () => {
  return (
    <div
      className="hero-section"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=1600&q=80")`
      }}
    >
      <div className="overlay"></div>

      <div className="hero-card">
        <h1>Garden Valley</h1>
        <p>Green beginnings start here</p>

        <div className="hero-buttons">
          <Link to="/login" className="btn login-btn">
            Login
          </Link>

          <Link to="/register" className="btn register-btn">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;