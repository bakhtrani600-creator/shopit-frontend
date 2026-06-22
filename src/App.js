import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AuthLoader from "./AuthLoader";

import UserRoutes from "./components/routes/userRoutes";
import AdminRoutes from "./components/routes/adminRoutes";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthLoader>
        <Header />

        <ToastContainer position="top-right" autoClose={2000} />

        <div className="container mt-5">
          
          <Routes>
  <Route path="/*" element={<UserRoutes />} />
  <Route path="/admin/*" element={<AdminRoutes />} />
 
</Routes>
        </div>

        <Footer />
      </AuthLoader>
    </BrowserRouter>
  );
}

export default App;