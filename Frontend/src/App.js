import React from "react";
import {createBrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Navbar from "./Components/Navbar";
import Slider from "./Components/Slider";
import Quicklinks from "./Components/Quicklinks";
import Footer from "./Components/Footer";
import Products from "./Components/Products";
import Cart from "./Components/Cart";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Header/>
    }
  ])

  return (
    <Routes>

      {/* ---------- HOME PAGE ---------- */}
      <Route
        path="/"
        element={
          <>
            <Header />
            <Navbar />
            <Slider />        
            <Quicklinks />
            <Footer />
          </>
        }
      />

      {/* ---------- PRODUCTS PAGE ---------- */}
      <Route
        path="/products"
        element={
          <>
            <Header />
            <Navbar />
            <Products />
            <Footer />
          </>
        }
      />
      <Route path="/cart" element={<Cart/>}/>
    </Routes>
  );
}

export default App;
