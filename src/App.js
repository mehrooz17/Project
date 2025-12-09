import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrendingPlant from "./components/TrendingPlant";
import TopSelling from "./components/TopSelling";
import CustomerReviews from "./components/CustomerReviews";
import Oplant from "./components/plant";
import Footer from "./components/Footer";

import "./App.css";


function App() {
  return (
    <div className="app-container">
    
      <Navbar />
      <HeroSection/>
      <TrendingPlant/>
      <TopSelling/>
      <CustomerReviews/>
      <Oplant/>
      <Footer/>


      
    </div>
  );
}

export default App;
