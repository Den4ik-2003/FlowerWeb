import { NavLink, useNavigate } from "react-router-dom";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="header container">
      <ul className="nav">
        <li>
          <img className="logo" src="./Icons/logo.svg" alt="Logo" />
        </li>
        <li>
          <ul className="list">
            <li>
              <NavLink className="menu" to="/home">
                Головна
              </NavLink>
            </li>
            <li>
              <NavLink className="menu" to="/flowers">
                Квіти
              </NavLink>
            </li>
            <li>
              <NavLink className="menu" to="/aboutus">
                Про нас
              </NavLink>
            </li>
            <li>
              <NavLink className="menu" to="/pay">
                Доставка і оплата
              </NavLink>
            </li>
            <li>
              <NavLink className="menu" to="/contact">
                Контакти
              </NavLink>
            </li>
          </ul>
        </li>
        <li>
          <ul className="nav_img">
            <li>
              <img className="like" onClick={() => navigate("/favorite")} src="./Icons/like.svg" alt="Like" />
            </li>
            <li>
              <img onClick={() => navigate("/basket")} src="./Icons/basket.svg" alt="Basket" />
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
}
