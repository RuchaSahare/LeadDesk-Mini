import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">

      <Toaster position="top-right" />

      <Navbar />

      <main className="flex-1 px-6 md:px-16 lg:px-24">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
};

export default App;