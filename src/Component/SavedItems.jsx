import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "./Nav";

function SavedItems() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSharedItems = async () => {
      try {
        const response = await fetch("http://localhost:5050/cart/shareditems");
        const data = await response.json();

        if (data.success) {
          setItems(data.items);
        }
      } catch (err) {
        console.error("Error fetching saved items:", err);
      }
    };

    fetchSharedItems();
  }, []);

  const handleCopy = (link) => {
    navigator.clipboard.writeText(link);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5050/cart/shareditems/${id}`, {
        method: "DELETE",
      });
      setItems(items.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  // ✅ Handle placing order from saved/shared item
  const handlePlaceOrder = (item) => {
    // Use the actual API field for color, fallback to empty string
    const orderDetails = {
      product: item.name || "Unknown Product",
      color: item.color || item.selectedColor || "Not Specified",
      size: item.size || item.selectedSize || "Not Specified",
      price: Number(item.price) || 0,
    };

    console.log("Saving order:", orderDetails); // debug

    // Save order details in localStorage
    localStorage.setItem("latestOrder", JSON.stringify(orderDetails));

    // Navigate to OrderSuccess page
    navigate("/orderSuccess");
  };

  return (
    <>
      <Nav />
      <div className="savedItemsContainer">
        <h1 className="pageTitle">Saved / Shared Items</h1>

        {items.length === 0 ? (
          <p className="emptyMessage">No items saved yet.</p>
        ) : (
          <div className="savedItemsList">
            {items.map((item) => {
              const shareLink = `http://localhost:5173/shared/${item._id}`;
              return (
                <div key={item._id} className="savedItemCard">
                  <h3 className="itemName">{item.name}</h3>

                  {item.color && <p><b>Color:</b> {item.color}</p>}
                  {item.size && <p><b>Size:</b> {item.size}</p>}
                  {item.customText && <p><b>Text:</b> {item.customText}</p>}
                  <p><b>Price:</b> ₹{item.price}</p>

                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="savedItemImage"
                    />
                  )}

                  <div className="shareLinkBox">
                    <a
                      href={shareLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shareLink"
                    >
                      {shareLink}
                    </a>

                    <div className="buttonGroup">
                      <button
                        className="copyButton"
                        onClick={() => handleCopy(shareLink)}
                      >
                        Copy
                      </button>

                      <button
                        className="deleteButton"
                        onClick={() => handleDelete(item._id)}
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
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default SavedItems;
