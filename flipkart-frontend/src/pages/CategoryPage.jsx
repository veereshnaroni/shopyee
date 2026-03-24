import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";

// Sample products for all categories
const allProducts = {
  Mobiles: [
    { id: 1, name: "iPhone 14", price: 79999, image: "/assets/images/phone.jpg" },
    { id: 2, name: "Samsung Galaxy S23", price: 69999, image: "/assets/images/phone2.jpg" },
  ],
  Laptops: [
    { id: 3, name: "MacBook Air", price: 109999, image: "/assets/images/laptop.jpg" },
    { id: 4, name: "Dell Inspiron", price: 55999, image: "/assets/images/laptop2.jpg" },
  ],
  Fashion: [
    { id: 5, name: "T-Shirt", price: 499, image: "/assets/images/tshirt.jpg" },
    { id: 6, name: "Jeans", price: 1299, image: "/assets/images/jeans.jpg" },
  ],
  Appliances: [
    { id: 7, name: "Mixer Grinder", price: 2999, image: "/assets/images/mixer.jpg" },
    { id: 8, name: "Air Conditioner", price: 35999, image: "/assets/images/ac.jpg" },
  ],
  Electronics: [
    { id: 9, name: "Headphones", price: 2999, image: "/assets/images/headphones.jpg" },
    { id: 10, name: "Camera", price: 35999, image: "/assets/images/camera.jpg" },
  ],
  Shoes: [
    { id: 11, name: "Running Shoes", price: 3499, image: "/assets/images/shoes.jpg" },
    { id: 12, name: "Formal Shoes", price: 4999, image: "/assets/images/shoes2.jpg" },
  ],
  Backpacks: [
    { id: 13, name: "Travel Backpack", price: 1999, image: "/assets/images/backpack.jpg" },
    { id: 14, name: "School Backpack", price: 1499, image: "/assets/images/backpack2.jpg" },
  ],
};

const CategoryPage = () => {
  const { category } = useParams(); // get category from route
  const products = allProducts[category] || [];

  return (
    <>
      <Navbar />
      <div style={{ display: "flex", backgroundColor: "#f5f5f5" }}>
        <SideMenu />

        <div style={{ flex: 1, padding: "20px 40px" }}>
          <h2 style={{ marginBottom: "20px", color: "#333" }}>{category}</h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "20px"
          }}>
            {products.map((p) => (
              <div key={p.id} style={{
                backgroundColor: "white",
                borderRadius: "10px",
                padding: "15px",
                border: "1px solid #ddd",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, box-shadow 0.2s"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)"; }}
              >
                <img src={p.image} alt={p.name} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
                <h3 style={{ margin: "10px 0", color: "#333" }}>{p.name}</h3>
                <p style={{ fontWeight: "bold", color: "#2874f0", marginBottom: "10px" }}>₹{p.price}</p>
                <button style={{
                  width: "100%",
                  padding: "8px 0",
                  backgroundColor: "#2874f0",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "500"
                }} onClick={e => { e.stopPropagation(); alert(`${p.name} added to cart`) }}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CategoryPage;