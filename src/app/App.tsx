import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Products } from "./components/Products";
import { Features } from "./components/Features";
import { Gallery } from "./components/Gallery";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <Products />
      <Features />
      <Gallery />
      <ContactSection />
      <Footer />
    </div>
  );
}
