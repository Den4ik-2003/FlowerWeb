import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "/data/products.json";
import "./favorite.css";

export default function Favorite() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const getLikedIds = () => JSON.parse(localStorage.getItem("like")) || [];

  useEffect(() => {
    const allProducts = data.products;
    const likedProducts = allProducts.filter((item) =>
      getLikedIds().includes(item.id)
    );
    setProducts(likedProducts);
  }, []);

  const handleDelete = (id) => {
    const updatedLikes = getLikedIds().filter((likedId) => likedId !== id);
    localStorage.setItem("like", JSON.stringify(updatedLikes));

    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
  };

  return (
    <div className="favorite container">
      {products.length > 0 ? (
        products.map((product) => (
          <div className="flowerCard" key={product.id}>
            <p className="cardName">{product.name}</p>
            <img className="cardImage" src={product.img} alt={product.name} />
            <div className="imagePlaceholder"></div>
            <div className="favoriteBuy">
              <h1 className="price">{product.price} грн</h1>
              <img
                id="delete"
                onClick={() => handleDelete(product.id)}
                src="./Icons/delete.svg"
                alt="Delete"
              />
            </div>
          </div>
        ))
      ) : (
        <h2 className="favoriteNull">Ви ще не додали улюблених товарів ❤️</h2>
      )}
    </div>
  );
}
