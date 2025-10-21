import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function SharedProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:5050/cart/share/${id}`);
        const data = await response.json();

        if (data.success && data.item) {
          setProduct(data.item);
        }
      } catch (err) {
        console.error("Error fetching shared product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="sharedLoading">Loading product...</div>;
  }

  if (!product) {
    return <div className="sharedError">Product not found</div>;
  }

  // Determine main image
  const mainImage = product.image || product.uploadedImage;

  return (
    <div className="sharedProductContainer">
      <h1 className="sharedTitle">{product.name}</h1>

      <div className="sharedCard">
        {mainImage ? (
          <img
            src={mainImage}
            alt={product.name}
            className="sharedProductImage"
            style={{ objectFit: "contain", width: "200px", height: "200px" }}
          />
        ) : (
          <div style={{ width: "200px", height: "200px", background: "#eee", display: "flex", justifyContent: "center", alignItems: "center" }}>
            No Image
          </div>
        )}

        <div className="sharedDetails">
          {product.name.toLowerCase().includes("t-shirt") && product.size && (
            <p><b>Size:</b> {product.size}</p>
          )}
          {product.color && <p><b>Color:</b> {product.color}</p>}
          {product.customText && <p><b>Custom Text:</b> {product.customText}</p>}
          <p><b>Quantity:</b> {product.quantity || 1}</p>
          <p><b>Price:</b> ₹{product.price}</p>

          {product.uploadedImage && (
            <p>
              <b>Uploaded Image:</b>
              <img
                src={product.uploadedImage}
                alt="Uploaded"
                style={{ width: "100px", height: "100px", objectFit: "contain", marginLeft: "10px" }}
              />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SharedProduct;
