import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="bg-cream">
      <Navbar />
      <Hero />
      <Products />
      <Footer />
    </main>
  );
}
