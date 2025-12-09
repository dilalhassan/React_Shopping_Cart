import React from "react";
import Navbar from "./components/Navbar";
import ProductList from "./pages/ProductList";
import Card from "./pages/Card";
import CheckOut from "./pages/CheckOut";
import ProductDetails from "./pages/ProductDetails";
import Fotter from "./components/Footer";
import { ToastContainer, toast, Bounce } from "react-toastify";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div className="min-h-screen bg-gray-950 font-sans">
          <Navbar />
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/card" element={<Card />} />
            <Route path="/checkout" element={<CheckOut />} />
          </Routes>
          <Fotter />
        </div>
      </Router>
    </>
  );
};

export default App;
