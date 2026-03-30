import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Gardening" },
    { id: 2, name: "Plants" },
    { id: 3, name: "Seeds" },
    { id: 4, name: "Bulbs" },
    { id: 5, name: "Planters" },
    { id: 6, name: "Soil & Fertilizer" },
    { id: 7, name: "Gifts" },
    { id: 8, name: "Pebbles" },
    { id: 9, name: "Accessories" },
    { id: 10, name: "Corporate Gifting" }
  ];

  return (
    <div className="category-header">
      {categories.map(cat => (
        <button
          key={cat.id}
          className="cat-btn"
          onClick={() => navigate(`/category/${cat.id}`)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default Header;
