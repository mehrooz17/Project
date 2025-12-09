import React from "react";
import plant1 from "../assets/plant1.png";
import bag from "../assets/bag.png";
import search from "../assets/search.png";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={plant1} alt="logo" />
        <span>FloraVision.</span>
      </div>

      <ul className="nav-menu">
        <li>Home</li>
        <li className="dropdown">
          Plants Type <span className="arrow">▼</span>
        </li>
        <li>More</li>
        <li>Contact</li>
      </ul>

     <div className="nav-icons">
  <img src={bag} alt="search" className="icon-img" />
  <img src={search} alt="bag" className="icon-img" />
  <i className="ri-menu-line"></i>
</div>
    </nav>
  );
}

export default Navbar;

