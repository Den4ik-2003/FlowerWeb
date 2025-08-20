import "./twoScreen.css";

export default function TwoScreen() {
  return (
    <div className="twoScreen container">
      <div>
        <h1>Чому FloraWeb?</h1>
        <div className="twoCards">
          <div className="twoCard">
            <img src="./Icons/time.svg" alt="Time" />
            <p>Швидка доставка в будь-яку точку Шептицького</p>
          </div>

          <div className="twoCard">
            <img src="./Icons/gift.svg" alt="Gift" />
            <p>Приємні подарунки та знижки для кожного клієнта</p>
          </div>

          <div className="twoCard">
            <img src="./Icons/love.svg" alt="Love" />
            <p>Ретельний індивідуальний підхід до кожного клієнта</p>
          </div>
        </div>
      </div>
      <img src="./Image/two_img.png" alt="Flower" />
    </div>
  );
}
