import React from "react";
import "./HeroSection.css";
import plant2 from "../assets/plant2.png"
import image1 from "../assets/image1.png"

function HeroSection() {
  return (
    <section className="hero">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <h1 className="hero-title">Earth’s Exhale</h1>

        <p className="hero-text">
          "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
          environment and its essential role in sustaining life.
        </p>

        <div className="hero-buttons">
          <button className="btn-buy">Buy Now</button>

          <div className="live-demo">
            <div className="play-btn">▶</div>
            <span>Live Demo...</span>
          </div>
        </div>

        {/* Testimonial */}
        <div className="testimonial">
          <img src={image1} className="test-img" />

          <div className="test-info">
            <h3>Ronnie Hammill</h3>
            <p className="stars">★★★★★</p>
            <p className="test-msg">
              I can't express how thrilled I am with my
              new natural plants! They bring such a
              fresh and vibrant energy to my home.
            </p>
          </div>
        </div>

      </div>

      {/* RIGHT PRODUCT CARD */}
      <div className="product-card">
        

        <img src={plant2} className="product-img" />

       <div className="pc-details">
  <p className="pc-type">Indoor Plant</p>

  <div className="pc-title-row">
    <h2 className="pc-name">Aglaonema <span>plant</span></h2>
    
  </div>

  <button className="pc-btn">Buy Now</button>
</div>


        <div className="slider-arrows">›</div>
        <div className="slider-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>

    </section>
  );
}

export default HeroSection;
