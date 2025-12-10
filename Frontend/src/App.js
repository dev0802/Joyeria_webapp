import React from "react";
// import {createBrowserRouter, RouterProvider } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import Header from "./Home-Components/Header";
import Navbar from "./Home-Components/Navbar";
import Slider from "./Home-Components/Slider";
import Quicklinks from "./Home-Components/Quicklinks";
import Footer from "./Home-Components/Footer";
import Products from "./Home-Components/Products";
import Product from "./Home-Components/Product";
import Rings from "./Category-Components/Rings";
import Necklaces from "./Category-Components/Necklaces";
import Earrings from "./Category-Components/Earrings";
import Cart from "./Home-Components/Cart";
import Login from "./Home-Components/Login";

function App() {
  // const rt = createBrowserRouter([
  //   {
  //     path: "/",
  //     element: <Header/>
  //   },
  //   {
  //     path: "/cart",
  //     element: <Cart/>
  //   },
  // ])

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
      {/* <Route path="/cart" element={<Cart/>}/> */}
      <Route
        path="/rings"
        element={
          <>
            <Header />
            <Navbar />
            <Rings />
            <Footer />
          </>
        }
      />

      <Route
        path="/necklaces"
        element={
          <>
            <Header />
            <Navbar />
            <Necklaces />
            <Footer />
          </>
        }
      />

      <Route
        path="/earrings"
        element={
          <>
            <Header />
            <Navbar />
            <Earrings />
            <Footer />
          </>
        }
      />

      <Route
        path="/cart"
        element={
          <>
            <Header />
            <Cart />
            <Footer />
          </>
        }
      />

      <Route
        path="/product"
        element={
          <>
            <Product />
            <Footer />
          </>
        }
      />

      <Route
        path="/login"
        element={
          <>
            <Login />
          </>
        }
      />

      <Route
        path="/product/:category/:id"
        element={
          <>
            <Header />
            <Product />
          </>
        }
      />
    </Routes>
  );
}

export default App;