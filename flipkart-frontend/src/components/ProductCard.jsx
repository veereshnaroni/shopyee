import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", margin: "10px", cursor: "pointer", width: "200px" }} onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.image} alt={product.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
    </div>
  );
};

export default ProductCard;