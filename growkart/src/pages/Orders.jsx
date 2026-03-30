import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";

const Orders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [orders, setOrders] = useState([]);

  /* ---------- FETCH USER ORDERS ---------- */
  useEffect(() => {
    if (!user) return;

    axios
      .get(`http://localhost:8080/myorders/user/${user.userId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  /* ---------- CANCEL ORDER ---------- */
  const handleCancel = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await axios.put(`http://localhost:8080/myorders/cancel/${orderId}`);

      alert(
        "Your order has been cancelled successfully. The refund amount will be credited to your bank account within 3–5 business days."
      );

      setOrders((prev) =>
        prev.map((order) =>
          order.orderId === orderId
            ? { ...order, orderStatus: "CANCELLED" }
            : order
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to cancel order");
    }
  };

  return (
    <div className="orders-container">
      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <p className="empty-orders">No orders found</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Products</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                <td>₹{order.totalAmount}</td>
                <td>
                  <span
                    className={`status ${order.orderStatus?.toLowerCase()}`}
                  >
                    {order.orderStatus}
                  </span>
                </td>

                <td>
                  {order.products?.map((product, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "4px",
                      }}
                    >
                      {/* Product Image */}
                      {product.imageUrl && (
                        <img
                          src={product.imageUrl}
                          alt={product.productName}
                          style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "4px" }}
                        />
                      )}
                      {/* Product Name */}
                      <span>{product.productName}</span>
                    </div>
                  ))}
                </td>

                <td>
                  {order.orderStatus !== "CANCELLED" && (
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancel(order.orderId)}
                    >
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
};

export default Orders;
