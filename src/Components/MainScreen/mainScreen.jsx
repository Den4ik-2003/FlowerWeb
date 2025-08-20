import { useNavigate } from "react-router-dom";
import "./mainScreen.css";

export default function MainScreen() {
  const navigate = useNavigate();
  return (
    <div className="mainScreen container">
      <div className="mainText">
        <h1>Квіти та букети будь-де в Шептицькому</h1>
        <p>
          Квіти – це наша любов, наше натхнення та наша турбота про вас! Ми
          порадуємо вас розумними цінами, гнучкими умовами доставки та
          квітковими композиціями від сучасних дизайнерів.
        </p>
        <input className="btn" onClick={() => navigate("/flowers") } type="button" value="Вибрати букет" />
      </div>
    </div>
  );
}
