import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../Components/Header/header";
import Home from "../Pages/Home/home";
import Footer from "../Components/Footer/footer";
import AboutUs from "../Pages/AboutUs/aboutUs";
import Basket from "../Pages/Basket/basket";
import Favorite from "../Pages/Favorite/favorite";
import Flowers from "../Pages/Flowers/flowers";
import Contact from "../Pages/Contact/contact";
import Pay from "../Pages/Pay/pay";
import Order from "../Pages/Order/order";

export default function Routing() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/aboutUs" element={<AboutUs />} />
                <Route path="/basket" element={<Basket />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/favorite" element={<Favorite />} />
                <Route path="/flowers" element={<Flowers />} />
                <Route path="/pay" element={<Pay />} />
                <Route path="/order" element={<Order />} />
            </Routes>
            <Footer />
        </Router>
    )
}