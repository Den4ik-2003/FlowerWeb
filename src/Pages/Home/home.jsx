import Contact from "../../Components/Contact/contact";
import Flower from "../../Components/Flower/flower";
import Gallery from "../../Components/Gallery/gallery";
import MainScreen from "../../Components/MainScreen/mainScreen";
import TwoScreen from "../../Components/TwoScreen/twoScreen";

export default function Home() {
  return (
    <div className="home">
      <MainScreen />
      <TwoScreen />
      <Flower />
      <Gallery />
      <Contact />
    </div>
  );
}
