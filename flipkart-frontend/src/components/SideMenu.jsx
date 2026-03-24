import React from "react";
import { useNavigate } from "react-router-dom";

const categories = ["Mobiles", "Laptops", "Fashion", "Appliances", "Electronics", "Shoes", "Backpacks"];

const SideMenu = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      width: "220px",
      backgroundColor: "white",
      borderRight: "1px solid #ddd",
      padding: "20px",
      height: "calc(100vh - 60px)"
    }}>
      <h3 style={{ marginBottom: "20px", color: "#2874f0" }}>Categories</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {categories.map((cat, i) => (
          <li key={i} style={{
            padding: "10px 0",
            cursor: "pointer",
            borderBottom: "1px solid #eee",
            transition: "background 0.2s"
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#f5f5f5"}
            onMouseLeave={e => e.currentTarget.style.background = "white"}
            onClick={() => navigate(`/category/${cat}`)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SideMenu;