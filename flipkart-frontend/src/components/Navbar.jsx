import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/images/logo.png"; // <-- Import from src/assets/images

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${search}`);
    setSearch("");
  };

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#2874f0",
      padding: "10px 40px",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }} onClick={() => navigate("/")}>
        <img src={logo} alt="logo" style={{ width: "100px", marginRight: "10px" }} />
      </div>

      {/* Search Bar */}
      <div style={{ display: "flex", flex: 1, margin: "0 20px" }}>
        <input
          type="text"
          placeholder="Search for products, brands and more"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px 0 0 5px",
            border: "none",
            outline: "none"
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "10px 15px",
            backgroundColor: "#ffe500",
            border: "none",
            borderRadius: "0 5px 5px 0",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >Search</button>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "25px", alignItems: "center", fontWeight: "500" }}>
        <Link to="/cart" style={{ color: "white" }}>Cart</Link>
        <Link to="/orders" style={{ color: "white" }}>Orders</Link>
        {user ? <span>Hello, {user.name}</span> : <Link to="/login" style={{ color: "white" }}>Login</Link>}
      </div>
    </nav>
  );
};

export default Navbar;