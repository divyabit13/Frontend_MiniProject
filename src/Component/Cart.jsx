import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "./Nav";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loadingIndex, setLoadingIndex] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const updatedItems = storedItems.map((item) => ({
      ...item,
      shareLink: item.shareLink || null,
      isSaved: item.isSaved || false,
    }));
    setCartItems(updatedItems);
  }, []);

  const handleSave = async (index) => {
    const item = cartItems[index];
    setLoadingIndex(index);

    try {
      const response = await fetch("http://localhost:5050/cart/addshare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: item.name,
          price: Number(item.price),
          image: item.image || item.uploadedImage || null,
          color: item.color || null,
          size: item.size || null,
          quantity: Number(item.quantity || 1),
          customText: item.customText || null,
          uploadedImage: item.uploadedImage || null,
        }),
      });

      const data = await response.json();

      if (data.success && data.link) {
        const updated = cartItems.map((itm, i) =>
          i === index ? { ...itm, isSaved: true } : itm
        );
        setCartItems(updated);
        localStorage.setItem("cartItems", JSON.stringify(updated));
      }
    } catch (error) {
      console.error("Error saving item:", error);
    } finally {
      setLoadingIndex(null);
    }
  };

  const handleDelete = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  // ✅ Add Order Now function
  const handlePlaceOrder = (item) => {
    const orderDetails = {
      product: item.name,
      color: item.color || "",
      size: item.size || "",
      price: Number(item.price) * Number(item.quantity || 1),
    };

    // Save order details in localStorage
    localStorage.setItem("latestOrder", JSON.stringify(orderDetails));

    // Navigate to OrderSuccess page
    navigate("/orderSuccess");
  };

  return (
    <>
    <Nav />
    <div className="cartContainer">
      <h1 className="cartTitle">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="emptyCart">
          <h3>No products in cart</h3>
          <button onClick={() => navigate("/")}>Go Back to Products</button>
        </div>
      ) : (
        <div className="cartList">
          {cartItems.map((item, index) => (
            <div key={index} className="cartCard">
              <img
                src={item.image || item.uploadedImage}
                alt={item.name}
                className="cartImage"
              />

              <div className="cartDetails">
                <h3>{item.name}</h3>
                {item.color && <p><b>Color:</b> {item.color}</p>}
                {item.size && <p><b>Size:</b> {item.size}</p>}
                {item.text && <p><b>Text:</b> {item.text}</p>}
                <p><b>Quantity:</b> {item.quantity || 1}</p>
                <p>
                  <b>Price:</b> ₹{" "}
                  {item.price !== undefined
                    ? Number(item.price) * Number(item.quantity || 1)
                    : "0"}
                </p>
              </div>

              <div className="cartActions">
                <button
                  className={`saveBtn ${item.isSaved ? "saved" : ""}`}
                  onClick={() => handleSave(index)}
                  disabled={item.isSaved || loadingIndex === index}
                >
                  {loadingIndex === index
                    ? "Saving..."
                    : item.isSaved
                    ? "✓ Saved"
                    : "Save & Share"}
                </button>

                <button
                  className="deleteBtn"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>

                {/* ✅ Order Now button */}
                <button
                  className="orderBtn"
                  onClick={() => handlePlaceOrder(item)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}

export default Cart;
