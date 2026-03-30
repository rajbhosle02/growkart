import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./CategoryProducts.css";

const CategoryProducts = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/category/${id}`)
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, [id]);

  return (
    <div className="product-container">
      <h2>📦 Category Products</h2>

      {products.length === 0 && <p className="empty">No products found</p>}

      <div className="product-cards">
        {products.map(p => (
          <div className="product-card" key={p.productId}>
            <img src={p.imageUrl} alt={p.productName} />

            <h3>{p.productName}</h3>

            <p><strong>Price:</strong> ₹{p.price}</p>
            <p><strong>Discount:</strong> ₹{p.discountPrice}</p>
            <p><strong>Stock:</strong> {p.stockQuantity}</p>
            <p><strong>SKU:</strong> {p.sku}</p>
            <p><strong>Rating:</strong> ⭐ {p.rating}</p>

            <div className="btn-group">
              <button>Add to Cart</button>
              <button>View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;
