import React from "react";
import "./TopSelling.css";

import plant6 from "../assets/plant6.png";
import plant7 from "../assets/plant7.png";
import plant8 from "../assets/plant8.png";
import plant9 from "../assets/plant9.png";
import plant10 from "../assets/plant10.png";
import plant11 from "../assets/plant11.png";

import bag from "../assets/white_bag_icon.png";

const items = [
  {
    id: 1,
    title: "Aglaonema plant",
    desc:
      "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "Rs. 300/-",
    img: plant6,
  },
  {
    id: 2,
    title: "Plantain Lilies",
    desc:
      "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes.",
    price: "Rs. 380/-",
    img: plant7,
  },
  {
    id: 3,
    title: "Cactus",
    desc: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    img: plant8,
  },
  {
    id: 4,
    title: "Swiss cheese Plant",
    desc:
      "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    img: plant9,
  },
  {
    id: 5,
    title: "Sansevieria plant",
    desc:
      "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    img: plant10,
  },
  {
    id: 6,
    title: "Agave plant",
    desc:
      "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves.",
    price: "Rs. 359/-",
    img: plant11,
  },
];

function Card({ item }) {
  return (
    <div className="ts-card">
      <div className="ts-card-image">
        <img src={item.img} alt={item.title} />
      </div>

      <div className="ts-card-body">
        <h3 className="ts-card-title">{item.title}</h3>
        <p className="ts-card-desc">{item.desc}</p>

        <div className="ts-card-bottom">
          <div className="ts-price">{item.price}</div>

          <button className="ts-bag-btn" aria-label="add to cart">
            <img src={bag} alt="bag" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TopSelling() {
  return (
    <section className="top-selling-wrap">
      <h2 className="ts-heading">
        <span className="ts-heading-deco"></span>
        Our Top Selling Plants
      </h2>

      <div className="ts-grid">
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
