import React, { useEffect, useState } from "react";
import axios from "axios";
import "./User.css";

const User = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState([10, 5000]);

  const categories = [
    { id: null, name: "All" },
  { id: 1, name: "Plants" },
  { id: 2, name: "Seeds" },
  
  { id: 4, name: "Fertilizer" },
  { id: 6, name: "Accessories" },
  ];

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = () => {
    axios.get("http://localhost:8080/product/getall")
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      });
  };

  const fetchByCategory = (id, name) => {
    setSelectedCategory(name);

    if (id === null) {
      fetchAllProducts();
      return;
    }

    axios.get(`http://localhost:8080/category/${id}`)
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      });
  };

  useEffect(() => {
    let temp = [...products];

    if (search.trim() !== "") {
      temp = temp.filter(p =>
        p.productName.toLowerCase().includes(search.toLowerCase())
      );
    }

    temp = temp.filter(
      p =>
        p.discountPrice >= priceRange[0] &&
        p.discountPrice <= priceRange[1]
    );

    setFilteredProducts(temp);
  }, [search, products, priceRange]);

  const handlePriceChange = (e, index) => {
    const value = Number(e.target.value);
    const newRange = [...priceRange];
    newRange[index] = value;
    setPriceRange(newRange);
  };

  const handleAddToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Login again");

    await axios.post("http://localhost:8080/cart/add", null, {
      params: { userId, productId, Quantity: 1 }
    });

    alert("Added to cart");
  };

  return (
    <div className="user-container">

      <div className="hero-section">
        <div className="hero-overlay">
          <h1>Bringing Nature Closer to You</h1>
          <p>Discover sustainable greenery for your home & garden.</p>
          <button className="hero-btn">Explore Plants</button>
        </div>
      </div>

      <div className="content-wrapper">

        <div className="left-panel">

          <div className="search-box">
            <h3>Search Products</h3>
            <input
              type="text"
              placeholder="Search here..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-card">
            <h3>Filter by Price</h3>
            <div className="price-label">
              ₹{priceRange[0]} - ₹{priceRange[1]}
            </div>

            <input
              type="range"
              min="10"
              max="5000"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(e, 0)}
            />

            <input
              type="range"
              min="10"
              max="5000"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(e, 1)}
            />
          </div>

        </div>

        <div className="right-panel">

          <h2>🌿 Garden Valley Products</h2>

          <div className="category-bar">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={selectedCategory === cat.name ? "active" : ""}
                onClick={() => fetchByCategory(cat.id, cat.name)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map(p => (
              <div className="product-card" key={p.productId}>

                <img
                  src={p.imageUrl}
                  alt={p.productName}
                  className="product-img"
                />

                <h3 className="product-name">{p.productName}</h3>

                <div className="price-row">
                  <div className="mrp">
                    MRP ₹{p.price}
                  </div>
                  <div className="discount-price">
                    ₹{p.discountPrice}
                  </div>
                </div>

                <div className="rating-row">
                  ⭐ 4.8
                </div>

                <p className="product-desc">
                  {p.description || "Premium quality plant for your garden."}
                </p>

                <button
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(p.productId)}
                >
                  Add to Cart
                </button>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default User;