import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import "./NavbarUser.css";
import growKartLogo from "../Images/GrowKartlogo.png";

const NavbarUser = () => {

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [showLocation, setShowLocation] = useState(false);
  const [location, setLocation] = useState({
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
    country: ""
  });

  const [orders, setOrders] = useState([]);

  /* ---------- FETCH SAVED ADDRESS ---------- */
  useEffect(() => {
    if (!user?.userId) return;

    axios
      .get(`http://localhost:8080/address/user/${user.userId}`)
      .then(res => {
        if (res.data) {
          setLocation(res.data);
        }
      })
      .catch(() => {});
  }, [user?.userId]);

  /* ---------- SAVE / UPDATE ADDRESS ---------- */
  const handleLocationSave = async () => {
    if (!location.addressLine || !location.city || !location.state || !location.pincode || !location.country) {
      alert("Please fill all address fields");
      return;
    }

    try {
      await axios.post(
        `http://localhost:8080/address/user/${user.userId}`,
        null,
        {
          params: location
        }
      );

      alert("Address saved successfully ✅");
      setShowLocation(false);

    } catch (error) {
      console.error(error);
      alert("Failed to save address ❌");
    }
  };

  /* ---------- FETCH USER ORDERS ---------- */
  useEffect(() => {
    if (!user?.userId) return;

    axios
      .get(`http://localhost:8080/myorders/user/${user.userId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, [user?.userId]);

  return (
    <nav className="navbar-user">

     <div className="logo">
        <span className="logo-text">Garden Valley</span>
       </div>

      <ul className="nav-menu">
        <li><NavLink to="/user">Home</NavLink></li>
        <li><NavLink to="/user/orders">My Orders ({orders.length})</NavLink></li>
        <li><NavLink to="/user/cart">🛒 Cart</NavLink></li>

        <li className="location-btn" onClick={() => setShowLocation(true)}>
          📍 {location.pincode || "Set Location"}
        </li>
      </ul>

      {showLocation && (
        <div className="location-modal">
          <div className="location-box">
            <h3>Delivery Address</h3>

            <input
              type="text"
              placeholder="Address Line"
              value={location.addressLine}
              onChange={(e) =>
                setLocation({ ...location, addressLine: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="City"
              value={location.city}
              onChange={(e) =>
                setLocation({ ...location, city: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="State"
              value={location.state}
              onChange={(e) =>
                setLocation({ ...location, state: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Pincode"
              value={location.pincode}
              onChange={(e) =>
                setLocation({ ...location, pincode: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Country"
              value={location.country}
              onChange={(e) =>
                setLocation({ ...location, country: e.target.value })
              }
            />

            <div className="location-actions">
              <button onClick={handleLocationSave}>Save</button>
              <button onClick={() => setShowLocation(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

    </nav>
  );
};

export default NavbarUser;
