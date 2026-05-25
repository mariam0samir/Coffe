import { useEffect } from "react";
import "aos/dist/aos.css"
import AOS from 'aos';
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import Banner from "./pages/Banner/Banner";
import AppStore from "./components/AppStore/AppStore";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";


const App = () => {
  useEffect(() => {
  AOS.init({
    offset:100,
    duration:700,
    easing:"ease-in",
    delay:100,
  })
}, [])
  return (
    <div className="overflow-hidden">
      <Navbar/>
      <Home/>
      <Services/>
      <Banner/>
      <AppStore/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default App
