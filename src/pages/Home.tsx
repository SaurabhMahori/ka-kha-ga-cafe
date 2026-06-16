import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Experience from "@/components/Experience";
import MenuCategories from "@/components/MenuCategories";
import WhyUs from "@/components/WhyUs";
import Gallery from "@/components/Gallery";
import Instagram from "@/components/Instagram";
import Reviews from "@/components/Reviews";
import Atmosphere from "@/components/Atmosphere";
import Location from "@/components/Location";
import Reservation from "@/components/Reservation";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <div className="min-h-screen bg-secondary w-full text-foreground selection:bg-accent selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Experience />
        <MenuCategories />
        <WhyUs />
        <Gallery />
        <Instagram />
        <Reviews />
        <Atmosphere />
        <Location />
        <Reservation />
        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
