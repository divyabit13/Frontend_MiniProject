// Save.jsx
import React, { useState } from "react";

function Save() {
  const [itemData, setItemData] = useState({
    name: "",
    price: "",
    color: "",
    size: "",
    customText: "",
  });
  const [shareLink, setShareLink] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setItemData({ ...itemData, [e.target.name]: e.target.value });
  };

  // Save item and generate shareable link
  const handleSaveAndShare = async () => {
    try {
      const response = await fetch("http://localhost:5050/cart/addshare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(itemData),
      });

      const data = await response.json();

      if (data.success) {
        setShareLink(data.link); // Set the shareable link to display
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Item to Share</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={itemData.name}
        onChange={handleChange}
        style={{ display: "block", margin: "10px 0" }}
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={itemData.price}
        onChange={handleChange}
        style={{ display: "block", margin: "10px 0" }}
      />
      <input
        type="text"
        name="color"
        placeholder="Color"
        value={itemData.color}
        onChange={handleChange}
        style={{ display: "block", margin: "10px 0" }}
      />
      <input
        type="text"
        name="size"
        placeholder="Size"
        value={itemData.size}
        onChange={handleChange}
        style={{ display: "block", margin: "10px 0" }}
      />
      <input
        type="text"
        name="customText"
        placeholder="Custom Text"
        value={itemData.customText}
        onChange={handleChange}
        style={{ display: "block", margin: "10px 0" }}
      />
      <button onClick={handleSaveAndShare} style={{ marginTop: "10px" }}>
        Save and Share
      </button>

      {shareLink && (
        <div style={{ marginTop: "20px" }}>
          <p>Shareable Link:</p>
          <input
            type="text"
            value={shareLink}
            readOnly
            style={{ width: "100%", padding: "5px" }}
          />
        </div>
      )}
    </div>
  );
}

export default Save;
