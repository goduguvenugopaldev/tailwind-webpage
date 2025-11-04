import "./App.css";
import Contact from "./assets/pages/Contact";
import Footer from "./assets/pages/Footer";
import HeroSection from "./assets/pages/HeroSection";
import Navbar from "./assets/pages/Navbar";
import OurTeam from "./assets/pages/OurTeam";
import Services from "./assets/pages/Services";
import Testimonials from "./assets/pages/Testimonials";

function App() {
  return (
    <>
      <Navbar />
      <div id="home">
        <HeroSection />
      </div>
      <div id="services">
        <Services />
      </div>
      <OurTeam />
      <div id="contact">
        <Contact />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}

export default App;
