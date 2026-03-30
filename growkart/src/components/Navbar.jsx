import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        Garden Valley
      </div>

      <ul className="nav-menu">

        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin">
            Admin
          </NavLink>
        </li>

        <li>
          <NavLink to="/login">
            Login
          </NavLink>
        </li>

        <li>
          <NavLink to="/register">
            Register
          </NavLink>
        </li>

      </ul>

    </nav>
  );
};

export default Navbar;