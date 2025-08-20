import { useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "/data/products.json"; 
import "./flower.css";

export default function Flower() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0); 

  const products = data.products;

  const flowerMenu = [
    { name: "Маленькі букети", category: "smallBouquets" },
    { name: "Великі букети", category: "largeBouquets" },
    { name: "Іграшки", category: "toys" },
    { name: "Шарики", category: "balloons" }
  ];

  const activeCategory = flowerMenu[activeIndex].category;
  const filteredProducts = products.filter(
    (product) => product.category === activeCategory
  );

  return (
    <div className="flower">
      <div className="menuFlower container">
        <h1>Виберіть свій ідеальний товар</h1>
        <ul className="flowerNav">
          {flowerMenu.map((item, index) => (
            <li
              key={index}
              className={activeIndex === index ? "flowerListActive" : "flowerList"}
              onClick={() => setActiveIndex(index)}
            >
              {item.name}
            </li>
          ))}
        </ul>
        <h1>Переглянути всі варіанти</h1>
        <p className="flowerText">
          Вам сподобався товар, але ви шукаєте інший варіант?
        </p>
        <input
          className="btn2"
          onClick={() => navigate("/flowers")}
          type="button"
          value="Переглянути все"
        />
      </div>

      <div className="cardsFlower container">
        {filteredProducts.map((product) => (
          <div className="flowerCard" key={product.id}>
            <p className="cardName">{product.name}</p>
            <img className="cardImage" src={product.img} alt={product.name} />
            <div className="imagePlaceholder"></div>
            <h1 className="price">{product.price} грн</h1>
            <input
              className="btn3"
              onClick={() => navigate("/flowers")}
              type="button"
              value="Переглянути"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
