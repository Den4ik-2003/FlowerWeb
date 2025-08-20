import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./order.css";

export default function Order() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    deliveryType: "",
    department: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Введіть ім’я";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Введіть прізвище";
    }

    if (!formData.deliveryType) {
      newErrors.deliveryType = "Оберіть службу доставки";
    }

    if (!formData.department.trim()) {
      newErrors.department = "Введіть номер відділення";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Введіть номер телефону";
    } else if (!/^\+?3?8?(0\d{9})$/.test(formData.phone)) {
      newErrors.phone = "Некоректний номер (приклад: 0931234567)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "radio" ? value : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowModal(true);
      setErrors({});
      setFormData({
        firstName: "",
        lastName: "",
        deliveryType: "",
        department: "",
        phone: "",
      });
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    localStorage.removeItem("cart");
    navigate("/");
  };

  return (
    <div className="order">
      <form onSubmit={handleSubmit} className="order-form">
        <h2>Оформлення замовлення</h2>

        <div className="form-group">
          <input
            type="text"
            name="firstName"
            placeholder="Ім’я"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <p className="error">{errors.firstName}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="lastName"
            placeholder="Прізвище"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <p className="error">{errors.lastName}</p>}
        </div>

        <div className="form-group">
          <label className="delivery-label">Служба доставки:</label>
          <div className="delivery-options">
            <label>
              <input
                type="radio"
                name="deliveryType"
                value="Нова Пошта"
                checked={formData.deliveryType === "Нова Пошта"}
                onChange={handleChange}
              />
              Нова Пошта
            </label>
            <label>
              <input
                type="radio"
                name="deliveryType"
                value="Укрпошта"
                checked={formData.deliveryType === "Укрпошта"}
                onChange={handleChange}
              />
              Укрпошта
            </label>
          </div>
          {errors.deliveryType && (
            <p className="error">{errors.deliveryType}</p>
          )}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="department"
            placeholder="Відділення"
            value={formData.department}
            onChange={handleChange}
          />
          {errors.department && <p className="error">{errors.department}</p>}
        </div>

        <div className="form-group">
          <input
            type="tel"
            name="phone"
            placeholder="Номер телефону"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="orderBtn">
          <button type="submit" className="submit-button">
            Замовити
          </button>
        </div>
      </form>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <p>✅ Ваше замовлення оформлено!</p>
            <button onClick={handleModalClose}>Закрити</button>
          </div>
        </div>
      )}
    </div>
  );
}
