import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛍️ Available Products</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(product => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "250px",
              borderRadius: "8px"
            }}
          >
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p><b>Price:</b> ₹{product.price}</p>
            <p><b>Quantity:</b> {product.quantity}</p>
            <p><b>Shipping:</b> {product.shipping ? "Yes" : "No"}</p>

            <button
              style={{
                padding: "5px 10px",
                background: "#333",
                color: "#fff",
                borderRadius: "5px"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
