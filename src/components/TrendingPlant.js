import React from "react";
import "./TrendingPlant.css";
import plant4 from "../assets/plant4.png";
import bag from "../assets/bag.png";
import plant5 from "../assets/plant5.png";   

function TrendingPlant() {
  return (
    <div className="Head">

      <div className="section-title-wrapper">
        <span className="bracket-left"></span>
        <h1 className="heading">Our Trendy plants</h1>
        <span className="bracket-right"></span>
      </div>

      {/* FIRST CARD */}
      <div className="trendy-plant">
        <div className="left-image">
          <img src={plant4} alt="plant" className="plant" />
        </div>

        <div className="right-content">
          <h2 className="title">For Your Desks Decorations</h2>

          <p className="desc">
            I recently added a beautiful desk decoration plant to my workspace,
            and it has made such a positive difference!
          </p>

          <p className="price">Rs. 599/-</p>

          <div className="buttons">
            <button className="explore-btn">Explore</button>
            <img src={bag} alt="bag" className="icon-btn" />
          </div>
        </div>
      </div>

      {/* SECOND CARD */}
      <div className="trendy-plant second-card">
        <div className="left-image">
          <img src={plant5} alt="plant" className="plant" />
        </div>

        <div className="right-content">
          <h2 className="title">For Your Desks Decorations</h2>

          <p className="desc">
            The greenery adds a touch of nature and serenity to my desk,
            making it feel more inviting and calming.
          </p>

          <p className="price">Rs. 399/-</p>

          <div className="buttons">
            <button className="explore-btn">Explore</button>
            <img src={bag} alt="bag" className="icon-btn" />
          </div>
        </div>
      </div>

    </div>
  );
}

export default TrendingPlant;
