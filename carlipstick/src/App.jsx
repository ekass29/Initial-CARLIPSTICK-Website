import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/stats";
import HowItWorks from "./components/HowItWorks";
import Products from "./components/Products";
import ProductCard from "./components/ProductCard";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Whatsapp from "./components/Whatsapp";

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <Products />
      <About />
      <WhyChoose />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
      <Whatsapp />
    </div>
  );
}

export default App;