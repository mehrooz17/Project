import React from "react";
import "./CustomerReviews.css";

import img1 from "../assets/image2.png";
import img2 from "../assets/image3.png";
import img3 from "../assets/image4.png";

export default function CustomerReviews() {
  const cards = [
    {
      id: 1,
      img: img1,
      name: "Shelly Russel",
      stars: "★★★★★",
      text:
        "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    },
    {
      id: 2,
      img: img2,
      name: "Lula Rolfson",
      stars: "★★★★★",
      text:
        "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    },
    {
      id: 3,
      img: img3,
      name: "Carol Huels",
      stars: "★★★★★",
      text:
        "It’s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    },
  ];

  return (
    <section className="cr-wrap">
      <div className="cr-inner">
        <h2 className="cr-heading">
          <span className="cr-deco-left"></span>
          Customer Review
          <span className="cr-deco-right"></span>
        </h2>

        <div className="cr-grid">
          {cards.map((c, idx) => (
            <article className="cr-card" key={c.id}>
              <img src={c.img} alt={c.name} className="cr-avatar" />
              <div className="cr-card-content">
                <h3 className="cr-name">{c.name}</h3>
                <div className="cr-stars">{c.stars}</div>
                <p className="cr-text">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
