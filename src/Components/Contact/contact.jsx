import { useState } from "react";
import "./contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false); 

  const validate = () => {
    let isValid = true;

    if (name.length < 2 || name.length > 10) {
      setNameError("Ім'я має бути від 2 до 10 символів");
      isValid = false;
    } else {
      setNameError("");
    }

    // Перевірка телефону
    const phonePattern = /^(\+380|0)\d{9}$/;
    if (!phonePattern.test(phone)) {
      setPhoneError("Телефон має починатися з +380 або 0 та містити 9 цифр після цього");
      isValid = false;
    } else {
      setPhoneError("");
    }

    return isValid;
  };

  const handleSubmit = () => {
    if (validate()) {
      setName("");
      setPhone("");
      setShowSuccess(true); 
    }
  };

  return (
    <div className="contact container">
      <div className="contact1">
        <h1>Контакти та зв'язок з нами</h1>

        <p>Працюєм з 9:00 до 20:00. Запити приймаються щодня, з понеділка по п'ятницю.</p>
        <p className="contactText">
          Якщо у вас є якісь питання, будь ласка, залиште свої контактні дані, і ми зв'яжемося з вами!
        </p>

        <input
          type="text"
          className="name"
          placeholder="Ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {nameError && <p style={{ color: "red" }}>{nameError}</p>}

        <input
          type="text"
          className="telephon"
          placeholder="Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {phoneError && <p style={{ color: "red" }}>{phoneError}</p>}

        <input
          type="button"
          value="Відправити"
          className="contactBtn"
          onClick={handleSubmit}
        />
      </div>

      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>✅ Успішно відправлено!</h2>
            <p>Ми скоро з вами зв'яжемося.</p>
            <button onClick={() => setShowSuccess(false)}>Закрити</button>
          </div>
        </div>
      )}

      <div className="cardContact">
        <div className="contacts">
          <div className="contactMe contactMeFirst">
            <img src="./Icons/email.svg" alt="Icon" />
            <p>floraweb@gmail.com</p>
          </div>
          <div className="contactMe">
            <img src="./Icons/telephon.svg" alt="Icon" />
            <p>+380 63 765 38 83</p>
          </div>
          <div className="contactMe">
            <img src="./Icons/location.svg" alt="Icon" />
            <p>Шептицький</p>
          </div>
          <p className="cardText cardsText">
            Кожен букет буде додано до брендованої картки з вашим текстом, засобу догляду за зрізаними квітами та практичну коробку для перенесення.
          </p>
          <p className="cardsText">За запитом, ми можемо зробити фото під час доставки.</p>
        </div>
        <div>
          <img src="./Image/flower.png" alt="Flower" />
        </div>
        <img src="./Image/purple roses.jpg" alt="Flower" />
      </div>
    </div>
  );
}
