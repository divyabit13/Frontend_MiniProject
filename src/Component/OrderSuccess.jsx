import React, { useState, useEffect } from "react"; // ✅ Add useState, useEffect
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState({
    product: "",
    color: "",
    size: "",
    price: 0,
  });

  useEffect(() => {
    const storedOrder = JSON.parse(localStorage.getItem("latestOrder"));
    if (storedOrder) {
      setOrderDetails(storedOrder);
    } else {
      navigate("/"); // go back if no order
    }
  }, [navigate]);

  const { product, color, size, price } = orderDetails;

  const orderNumber = `ORD-${Date.now()}-SVADFB3Y1`;
  const orderDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="order-success-container">
      <div className="order-card">
        <div className="check-icon">✔</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Your customized gift is on its way!</p>

        <div className="order-number-container">
          <label>Order Number:</label>
          <div className="order-number">{orderNumber}</div>
        </div>

        <div className="info-section">
          <h2>Gift Item</h2>
          <p>{product}</p>
          <p>Color: {color}</p>
        </div>

        <div className="info-section">
          <h2>Order Date</h2>
          <p>{orderDate}</p>
        </div>

        <div className="total-box">
          <span>Total Amount</span>
          <span>₹ {price}</span>
        </div>

        <button onClick={() => navigate("/")} className="continue-btn">Continue Shopping</button>

        <p className="footer-text"> A confirmation email will be sent shortly. </p>
      </div>
    </div>
  );
}

export default OrderSuccess;
