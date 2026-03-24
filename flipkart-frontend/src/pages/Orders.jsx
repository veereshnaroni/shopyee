import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Orders = () => (
  <>
    <Navbar />
    <div style={{ padding: "20px" }}>
      <h2>Your Orders</h2>
      <p>List of past orders will show here.</p>
    </div>
    <Footer />
  </>
);

export default Orders;