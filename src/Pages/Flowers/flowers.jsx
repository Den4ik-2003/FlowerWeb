import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./flowers.css";
import data from "/data/products.json";

export default function Flowers() {
  const navigate = useNavigate();
  const products = data.products;

  const [likedProducts, setLikedProducts] = useState(
    JSON.parse(localStorage.getItem("like")) || []
  );

  const [cartProducts, setCartProducts] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const handleLike = (productId) => {
    setLikedProducts((prev) => {
      let newLike;
      if (prev.includes(productId)) {
        newLike = prev.filter((id) => id !== productId);
      } else {
        newLike = [...prev, productId];
      }
      localStorage.setItem("like", JSON.stringify(newLike));
      return newLike;
    });
  };

  const handleBasket = (productId) => {
    setCartProducts((prev) => {
      let newCart;
      if (prev.includes(productId)) {
        newCart = prev.filter((id) => id !== productId);
      } else {
        newCart = [...prev, productId];
      }
      localStorage.setItem("cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  return (
    <div className="flowers container">
      {products.map((product) => (
        <div className="flowerCard" key={product.id}>
          <p className="cardName">{product.name}</p>
          <img className="cardImage" src={product.img} alt={product.name} />
          <div className="imagePlaceholder"></div>
          <div className="ordersInfo cardIcon">
            <h1 className="price">{product.price} грн</h1>
            <div>
              <img
                className="like"
                onClick={() => handleLike(product.id)}
                src={
                  likedProducts.includes(product.id)
                    ? "./Icons/likeActive.svg"
                    : "./Icons/like.svg"
                }
                alt="Like"
              />
              <img
                className="baskets"
                onClick={() => handleBasket(product.id)}
                src={
                  cartProducts.includes(product.id)
                    ? "./Icons/basketActive.svg"
                    : "./Icons/basket.svg"
                }
                alt="Basket"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
