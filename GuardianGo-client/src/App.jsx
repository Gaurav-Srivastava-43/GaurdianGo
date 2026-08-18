import './App.css'
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import DietPal from "./pages/DietPal";
import KnowMore from "./pages/KnowMore";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FFEBD3] text-[#17323A]">

        <TopBar />
        <Navbar />

        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/diet-pal"
              element={<DietPal />}
            />

            <Route
              path="/know-more"
              element={<KnowMore />}
            />

            <Route
              path="/about-us"
              element={<AboutUs />}
            />

          </Routes>
        </main>

        <Chatbot />
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
