import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [selected, setSelected] = useState("home");
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState("All Products");

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
const [orders, setOrders] = useState([]);

  const [productForm, setProductForm] = useState({
    productName: "",
    category: { categoryId: "" },
    price: "",
    discountPrice: "",
    imageUrl: "",
    description: "",
    stockQuantity: "",
    sku: "",
 
    isActive: true
  });

  /* ---------------- CATEGORIES ---------------- */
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

  /* ---------------- FETCH ALL PRODUCTS ---------------- */
  const fetchAllProducts = () => {
    setSelectedCategoryId(null);
    setSelectedCategoryName("All Products");

    axios
      .get("http://localhost:8080/product/getall")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  /* ---------------- EFFECTS ---------------- */
  useEffect(() => {
    if (selected === "viewproduct") {
      fetchAllProducts();
    }
  }, [selected]);

  useEffect(() => {
    if (selected === "viewusers") {
      axios
        .get("http://localhost:8080/user/getall")
        .then(res => setUsers(res.data))
        .catch(err => console.error(err));
    }
  }, [selected]);

  /* ---------------- HANDLERS ---------------- */
  const handleCategoryClick = (id, name) => {
    setSelectedCategoryId(id);
    setSelectedCategoryName(name);

    axios
      .get(`http://localhost:8080/category/${id}`)
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "categoryId") {
      setProductForm({
        ...productForm,
        category: { categoryId: value }
      });
    } else {
      setProductForm({ ...productForm, [name]: value });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/product/add1", productForm);
      alert("Product Added Successfully!");
      setSelected("viewproduct");
    } catch (err) {
      console.error(err);
    }
  };



  const [cartList, setCartList] = useState([]);
useEffect(() => {
  if (selected === "view cart") {
    axios
      .get("http://localhost:8080/cart/getall")
      .then((res) => setCartList(res.data))
      .catch((err) => console.error(err));
  }
}, [selected]);

useEffect(() => {
  if (selected === "vieworders") {
    axios
      .get("http://localhost:8080/myorders/getall") // admin endpoint for all orders
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }
}, [selected]);
const handleCancelOrder = async (orderId) => {
  if (!window.confirm("Are you sure you want to cancel this order?")) return;

  try {
    await axios.put(`http://localhost:8080/myorders/cancel/${orderId}`);
    alert("Order cancelled successfully");

    setOrders(prev =>
      prev.map(order =>
        order.orderId === orderId
          ? { ...order, orderStatus: "CANCELLED", paymentStatus: "REFUND_INITIATED" }
          : order
      )
    );
  } catch (err) {
    console.error(err);
    alert("Failed to cancel order");
  }
};


  const handleRemove = (cartId) => {
    if (!window.confirm("Are you sure you want to remove this item?")) return;

    axios
      .delete(`http://localhost:8080/cart/delete/${cartId}`)
      .then(() => {
        setCartList((prev) =>
          prev.filter((item) => item.cartId !== cartId)
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to remove item");
      });
    };


const handleEditProduct = (product) => {
  setEditId(product.productId);

  setProductForm({
    productId: product.productId,
    productName: product.productName,
    price: product.price,
    discountPrice: product.discountPrice,
    stockQuantity: product.stockQuantity, 
    sku: product.sku,
   
    imageUrl: product.imageUrl,
    description: product.description,
    category: product.category, 
    isActive: product.isActive
  });

  setIsEditing(true);
};

 const handleUpdateProduct = async (e) => {
  e.preventDefault();

  try {
    const updatedProduct = {
      ...productForm,
      stockQuantity: Number(productForm.stockQuantity), // ✅ ensure number
      price: Number(productForm.price),
      discountPrice: Number(productForm.discountPrice)
    };

    await axios.patch(
      `http://localhost:8080/product/update/${editId}`,
      updatedProduct
    );

    setProducts(products.map(p =>
      p.productId === editId ? { ...p, ...updatedProduct } : p
    ));

    setIsEditing(false);
    alert("Product Updated Successfully!");
  } catch (err) {
    console.error("Update failed:", err);
    alert("Update failed");
  }
};


  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`http://localhost:8080/product/delete/${id}`);
      setProducts(products.filter(p => p.productId !== id));
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- RENDER CONTENT ---------------- */
  const renderContent = () => {
    switch (selected) {

      case "viewproduct":
        return (
          <main className="admin-main">
          <div className="product-container">

            {/* CATEGORY HEADER */}
            <div className="category-header">
              <button
                className={!selectedCategoryId ? "active" : ""}
                onClick={fetchAllProducts}
              >
                All
              </button>

              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={selectedCategoryId === cat.id ? "active" : ""}
                  onClick={() => handleCategoryClick(cat.id, cat.name)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* TITLE */}
            <h2>📦 {selectedCategoryName} Products</h2>

            {/* PRODUCT GRID */}
            <div className="product-cards">
              {products.map(p => (
                <div className="product-card" key={p.productId}>
                  <img src={p.imageUrl} alt={p.productName} />

                  <h3>{p.productName}</h3>
                  <p>Price: ₹{p.price}</p>
                  <p>Discount: ₹{p.discountPrice}</p>
                  <p>Stock: {p.stockQuantity}</p>
                  <p>SKU: {p.sku}</p>
                

                  <div className="btn-group">
                    <button onClick={() => handleEditProduct(p)}>Edit</button>
                    <button onClick={() => handleDeleteProduct(p.productId)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          </main>
        );

      case "viewusers":
        return (
          <div className="users-container">
            <h2>👥 All Users</h2>
            <table className="user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.userId}>
                    <td>{u.userId}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
        );

      case "addproduct":
        return (
        <div className="addproduct-container">
  <h2>➕ Add Product</h2>

  <form className="addproduct-form" onSubmit={handleAddProduct}>

    <div className="form-row">
      <label>Product Name</label>
      <input name="productName" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Category ID</label>
      <input name="categoryId" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Price</label>
      <input name="price" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Discount Price</label>
      <input name="discountPrice" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Stock Quantity</label>
      <input name="stockQuantity" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>SKU</label>
      <input name="sku" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Image URL</label>
      <input name="imageUrl" onChange={handleChange} />
    </div>

    <div className="form-row">
      <label>Description</label>
      <textarea name="description" onChange={handleChange}></textarea>
    </div>

    <div className="form-row">
      <button type="submit" className="add-btn">Add Product</button>
    </div>

  </form>
</div>

        );
        
    case "view cart":
  return (
    <div className="cart_container">
      <h2>All Cart Products</h2>

      <table className="cart_table">
        <thead>
          <tr>
            <th>Cart ID</th>
            <th>User ID</th>
            <th>User Name</th>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {cartList && cartList.length > 0 ? (
            cartList.map((cart) => (
              <tr key={cart.cartId}>
                <td>{cart.cartId}</td>
                <td>{cart.user?.userId}</td>
                <td>{cart.user?.name}</td>
                <td>{cart.product?.productId}</td>
                <td>{cart.product?.name}</td>
                <td>{cart.product?.price}</td>
                <td>{cart.quantity}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(cart.cartId)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No cart items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  case "vieworders":
  return (
    <div className="orders-container">
      <h2>📦 All Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User ID</th>
              <th>User Name</th>
              <th>Date</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Products</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(order => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.user?.userId}</td>
                <td>{order.user?.name}</td>
                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                <td>₹{order.totalAmount}</td>
                <td>
                  <span className={`status ${order.orderStatus?.toLowerCase()}`}>
                    {order.orderStatus}
                  </span>
                </td>
                <td>{order.paymentStatus}</td>
                <td>
                  {order.products?.map((product, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                      {product.imageUrl && <img src={product.imageUrl} alt={product.productName} style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "4px" }} />}
                      <span>{product.productName}</span>
                    </div>
                  ))}
                </td>
                <td>
                  {order.orderStatus !== "CANCELLED" && (
                    <button className="cancel-btn" onClick={() => handleCancelOrder(order.orderId)}>
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );


      default:
        return (
          <div className="admin-welcome">
            
            <h1 className="admin-h1">Welcome Admin 👋</h1>
            <p className="admin-p">Manage GrowKart Products 🚀</p>
          </div>
        );
    }
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2 className="sidebar-title">Garden Valley</h2>
          <p className="sidebar-subtitle">Admin Panel</p>
        <ul>
  <li onClick={() => setSelected("viewproduct")}>View Products</li>
  <li onClick={() => setSelected("viewusers")}>View Users</li>
  <li onClick={() => setSelected("addproduct")}>Add Product</li>
  <li onClick={() => setSelected("view cart")}>View Cart</li>
  <li onClick={() => setSelected("vieworders")}>View Orders</li>

</ul>

      </aside>

      <main className="admin-main">
        {renderContent()}
      </main>

     {isEditing && (
  <div className="modal-overlay">
    <div className="modal-box">
      <h2>Edit Product</h2>

      <form onSubmit={handleUpdateProduct} className="edit-form">

        <input
          name="productName"
          value={productForm.productName}
          onChange={handleChange}
          placeholder="Product Name"
        />

        <input
          name="price"
          value={productForm.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <input
          name="discountPrice"
          value={productForm.discountPrice}
          onChange={handleChange}
          placeholder="Discount Price"
        />

        <input
          type="number"
          name="stockQuantity"
          value={productForm.stockQuantity}
          onChange={handleChange}
          placeholder="Stock Quantity"
        />

        <div className="modal-buttons">
          <button type="submit" className="update-btn">
            Update
          </button>

          <button
            type="button"
            className="cancel-btn-modal"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  </div>
)}
    </div>
  );
};

export default AdminDashboard;
