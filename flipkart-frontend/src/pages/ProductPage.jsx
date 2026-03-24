import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ProductPage = () => {
  const { id } = useParams();

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Product Details for Product ID: {id}</h2>
        <p>Here you can fetch product details from backend.</p>
      </div>
      <Footer />
    </>
  );
};

export default ProductPage;