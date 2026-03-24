// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";

// ✅ Import images from src/assets/images
import mobileCat from "../assets/images/mobile-cat.jpg";
import laptopCat from "../assets/images/laptop-cat.jpg";
import fashionCat from "../assets/images/fashion-cat.jpg";
import appliancesCat from "../assets/images/appliances-cat.jpg";
import electronicsCat from "../assets/images/electronics-cat.jpg";
import shoesCat from "../assets/images/shoes-cat.jpg";
import backpackCat from "../assets/images/backpack-cat.jpg";

import banner1 from "../assets/images/banner1.jpg";
import banner2 from "../assets/images/banner2.jpg";
import banner3 from "../assets/images/banner3.jpg";

import phoneImg from "../assets/images/phone.jpg";
import laptopImg from "../assets/images/laptop.jpg";
import headphonesImg from "../assets/images/headphones.jpg";
import watchImg from "../assets/images/watch.jpg";
import cameraImg from "../assets/images/camera.jpg";
import shoesImg from "../assets/images/shoes.jpg";
import backpackImg from "../assets/images/backpack.jpg";
import airpodsImg from "../assets/images/airpods.jpg";

// Categories using imported images
const categories = [
  { name: "Mobiles", img: mobileCat },
  { name: "Laptops", img: laptopCat },
  { name: "Fashion", img: fashionCat },
  { name: "Appliances", img: appliancesCat },
  { name: "Electronics", img: electronicsCat },
  { name: "Shoes", img: shoesCat },
  { name: "Backpacks", img: backpackCat },
];

// Banners using imported images
const banners = [banner1, banner2, banner3];

// Products using imported images
const products = [
  { id: 1, name: "Smartphone", price: 15999, image: phoneImg },
  { id: 2, name: "Laptop", price: 45999, image: laptopImg },
  { id: 3, name: "Headphones", price: 2999, image: headphonesImg },
  { id: 4, name: "Smartwatch", price: 7999, image: watchImg },
  { id: 5, name: "Camera", price: 35999, image: cameraImg },
  { id: 6, name: "Shoes", price: 3499, image: shoesImg },
  { id: 7, name: "Backpack", price: 1999, image: backpackImg },
  { id: 8, name: "Airpods", price: 4999, image: airpodsImg },
];

const Home = () => {
  const [bannerIndex, setBannerIndex] = useState(0);

  // Auto-rotate banners
  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ display: "flex", backgroundColor: "#f5f5f5" }}>
        {/* SideMenu */}
        <SideMenu />

        {/* Main content */}
        <div style={{ flex: 1, padding: "20px 40px" }}>
          {/* Banner Carousel */}
          <div style={{ position: "relative", width: "100%", overflow: "hidden", marginBottom: "30px" }}>
            <img
              src={banners[bannerIndex]}
              alt="banner"
              style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "10px" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                right: "20px",
                color: "white",
                fontWeight: "bold",
                background: "rgba(0,0,0,0.4)",
                padding: "5px 10px",
                borderRadius: "5px",
              }}
            >
              {bannerIndex + 1} / {banners.length}
            </div>
          </div>

          {/* Categories */}
          <section style={{ marginBottom: "30px" }}>
            <h2 style={{ marginBottom: "20px", color: "#333" }}>Shop by Categories</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              {categories.map((cat, i) => (
                <div
                  key={i}
                  style={{
                    flex: "1 0 150px",
                    background: "white",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                    padding: "15px",
                    textAlign: "center",
                    cursor: "pointer",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                >
                  <img src={cat.img} alt={cat.name} style={{ width: "100%", height: "100px", objectFit: "cover", borderRadius: "5px" }} />
                  <p style={{ marginTop: "10px", fontWeight: "500" }}>{cat.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Products */}
          <section style={{ background: "#f9f9f9", borderTop: "1px solid #eee", padding: "20px", borderRadius: "10px" }}>
            <h2 style={{ marginBottom: "20px", color: "#333" }}>Featured Products</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "20px",
              }}
            >
              {products.map((p) => (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "10px",
                    padding: "15px",
                    border: "1px solid #ddd",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                >
                  <img src={p.image} alt={p.name} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
                  <h3 style={{ margin: "10px 0", color: "#333" }}>{p.name}</h3>
                  <p style={{ fontWeight: "bold", color: "#2874f0", marginBottom: "10px" }}>₹{p.price}</p>
                  <button
                    style={{
                      width: "100%",
                      padding: "8px 0",
                      backgroundColor: "#2874f0",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontWeight: "500",
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;