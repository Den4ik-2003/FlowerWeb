import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "/data/products.json";
import "./basket.css";

export default function Basket() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const getLikedIds = () => JSON.parse(localStorage.getItem("cart")) || [];

  useEffect(() => {
    const baskedIds = JSON.parse(localStorage.getItem("cart")) || [];
    const allProducts = data.products;
    const baskedProducts = allProducts.filter((item) =>
      baskedIds.includes(item.id)
    );
    setProducts(baskedProducts);
  }, []);

  const deleteBasket = (id) => {
    const updatedLikes = getLikedIds().filter((likedId) => likedId !== id);
    localStorage.setItem("cart", JSON.stringify(updatedLikes));

    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
  };

  return (
    <div className="basket">
      <div className="favorite container">
        {products.length > 0 ? (
          products.map((product) => (
            <div className="flowerCard" key={product.id}>
              <p className="cardName">{product.name}</p>
              <img className="cardImage" src={product.img} alt={product.name} />
              <div className="imagePlaceholder"></div>
              <div className="price1">
                <h1 className="price">{product.price} грн</h1>
                <img
                  src="./Icons/delete.svg"
                  onClick={() => deleteBasket(product.id)}
                  alt="Basket"
                />
              </div>
            </div>
          ))
        ) : (
          <h2 className="basketNull">Ви ще не додали товар в корзину ❤️</h2>
        )}
      </div>
      {products.length > 0 && (
  <div className="oplata">
    <h1 className="price2">До сплати: </h1>
    <h1>
      {products.reduce(
        (total, product) => total + Number(product.price),
        0
      )} грн
    </h1>
    <input
      type="button"
      onClick={() => navigate("/order")}
      className="btn4"
      value="Оплатити"
    />
  </div>
)}

    </div>
  );
}
