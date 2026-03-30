import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";

const Cart = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [cartList, setCartList] = useState([]);

  useEffect(() => {
    if (!user) return;
    fetchCart();
  }, [user]);

  const fetchCart = () => {
    axios
      .get(`http://localhost:8080/cart/getall1?userId=${user.userId}`)
      .then(res => setCartList(res.data))
      .catch(err => console.error(err));
  };

  const updateQuantity = async (cartId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put(
        `http://localhost:8080/cart/update`,
        null,
        { params: { cartId, quantity: newQuantity } }
      );

      setCartList(prev =>
        prev.map(item =>
          item.cartId === cartId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    } catch {
      alert("Failed to update quantity");
    }
  };

  const handleRemove = async (cartId) => {
    try {
      await axios.delete(`http://localhost:8080/cart/delete/${cartId}`);
      setCartList(prev => prev.filter(item => item.cartId !== cartId));
    } catch {
      alert("Failed to remove item");
    }
  };

  const clearCart = async () => {
    for (let item of cartList) {
      await axios.delete(`http://localhost:8080/cart/delete/${item.cartId}`);
    }
    setCartList([]);
  };

  const calculateTotal = (items) => {
    return items.reduce(
      (sum, item) =>
        sum +
        item.quantity *
          (item.product?.discountPrice || item.product?.price || 0),
      0
    );
  };

  const totalAmount = calculateTotal(cartList);

  const checkAddressBeforePayment = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/address/user/${user.userId}`
      );
      if (!res.data) {
        alert("⚠ Please set your delivery address first!");
        return false;
      }
      return true;
    } catch {
      alert("⚠ Please set your delivery address first!");
      return false;
    }
  };

  const startPayment = async (itemsToPay) => {
    const addressExists = await checkAddressBeforePayment();
    if (!addressExists) return;

    const amount = calculateTotal(itemsToPay);
    if (amount <= 0) {
      alert("Invalid amount");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/getTransaction/${amount}`
      );

      const orderData = response.data;

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Garden Valley",
        description: "Order Payment",
        order_id: orderData.orderId,
        handler: async function () {
          const newOrder = {
            user: { userId: user.userId },
            totalAmount: amount,
            paymentStatus: "PAID",
            orderStatus: "CONFIRMED",
            products: itemsToPay.map(item => ({
              productId: item.product.productId
            }))
          };

          await axios.post("http://localhost:8080/myorders/add", newOrder);

          for (let item of itemsToPay) {
            await axios.delete(`http://localhost:8080/cart/delete/${item.cartId}`);
          }

          alert("✅ Payment successful! Order confirmed.");
          fetchCart();
        },
        theme: { color: "#FFA500" }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Payment Failed ❌");
    }
  };

  const handleFullPayment = () => {
    startPayment(cartList);
  };

  const handleSingleBuy = (cartItem) => {
    startPayment([cartItem]);
  };

  return (
    <div className="cart-container">
      <h2>🛒 My Cart</h2>

      {cartList.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {cartList.map((cart) => (
                <tr key={cart.cartId}>
                  <td>
                    <div className="product-info">
                      <img
                        src={cart.product?.imageUrl}
                        alt={cart.product?.productName}
                      />
                      <div className="product-text">
                        <span className="product-name">
                          {cart.product?.productName}
                        </span>
                        <div className="cart-rating">⭐ 4.8</div>
                      </div>
                    </div>
                  </td>

                  <td>
                    ₹{cart.product?.discountPrice || cart.product?.price}
                  </td>

                  <td>
                    <div className="qty-controls">
                      <button onClick={() =>
                        updateQuantity(cart.cartId, cart.quantity - 1)}>
                        −
                      </button>
                      <span>{cart.quantity}</span>
                      <button onClick={() =>
                        updateQuantity(cart.cartId, cart.quantity + 1)}>
                        +
                      </button>
                    </div>
                  </td>

                  <td>
                    ₹{cart.quantity *
                      (cart.product?.discountPrice || cart.product?.price)}
                  </td>

                  <td>
                    <button
                      className="buy-btn"
                      onClick={() => handleSingleBuy(cart)}
                    >
                      Buy Now
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(cart.cartId)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-total">
            <h3>Total Amount: ₹{totalAmount}</h3>
            <button className="pay-btn" onClick={handleFullPayment}>
              Buy All
            </button>
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;