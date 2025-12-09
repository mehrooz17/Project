import React from "react";
import "./Footer.css";
import plant from "../assets/plant.png"; // logo image

export default function Footer() {
  return (
    <footer className="footer">

      {/* Left Logo + Text */}
      <div className="footer-left">
        <div className="footer-logo">
          <img src={plant} alt="logo" />
          <h2>FloraVision.</h2>
        </div>

        <p className="footer-desc">
          "From lush indoor greens to vibrant outdoor blooms, our plants are
          crafted to thrive and elevate your living environment."
        </p>

        <div className="footer-social">
          <span>FB</span>
          <span>TW</span>
          <span>LI</span>
        </div>
      </div>

      {/* Middle Links */}
      <div className="footer-links">
        <h3>Quick Link's</h3>

        <a href="#">Home</a>
        <a href="#">Type’s Of plant’s</a>
        <a href="#">Contact</a>
        <a href="#">Privacy</a>
      </div>

      {/* Right Email Box */}
      <div className="footer-right">
        <h3>For Every Update.</h3>

        <div className="email-box">
          <input type="text" placeholder="Enter Email" />
          <button>SUBSCRIBE</button>
        </div>

        {/* --> Moved inside footer-right so it sits directly under the email box */}
        <p className="footer-bottom">FloraVision © all rights reserved</p>
      </div>

    </footer>
  );
}
