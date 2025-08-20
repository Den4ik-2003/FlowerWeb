import { useNavigate } from "react-router-dom"
import "./footer.css"

export default function Footer() {
    const navigate = useNavigate();

    return (
        <div className="footer">
            <div>
                <img className="mb15" src="./Icons/logo2.svg" alt="Icons" />
                <p className="mb15">Ми приймаємо до оплати:</p>
                <div className="footerIcon mb15">
                    <img src="./Icons/card.svg" alt="Icon" />
                    <img src="./Icons/pix.svg" alt="Icon" />
                    <img src="./Icons/money.svg" alt="Icon" />
                </div>
                <p className="mb15">Наша політика конфіденційності</p>
                <p>© 2025 Всі права захищено</p>
            </div>
            <div>
                <p className="mb15">Слідкуйте за нами в соціальних мережах:</p>
                <div className="mb15 footerSoc">
                    <img src="/Icons/inst.svg" alt="Icons" />
                    <img src="/Icons/facebok.svg" alt="Icons" />
                    <img src="/Icons/twiter.svg" alt="Icons" />
                </div>
                <input className="footerBtn" onClick={() => navigate("/contact")} type="button" value="Зв'яжіться з нами" />
            </div>
        </div>
    )
}