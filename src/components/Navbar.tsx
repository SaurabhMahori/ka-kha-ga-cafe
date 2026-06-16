import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Experience", id: "experience" },
    { name: "Menu", id: "menu" },
    { name: "Gallery", id: "gallery" },
    { name: "Reviews", id: "reviews" },
    { name: "Location", id: "location" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-secondary/90 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col cursor-pointer" onClick={() => scrollTo("hero")}>
          <span className="font-serif text-2xl md:text-3xl font-bold text-primary leading-none">
            KA KHA GA
          </span>
          <span className="font-serif text-accent italic text-[10px] md:text-xs tracking-widest mt-1">
            Exclusively Pure Veg
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className="text-sm font-medium tracking-wide text-foreground/80 hover:text-accent transition-colors uppercase"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+919818114833"
            className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
          >
            Call Now
          </a>
          <Button
            onClick={() => scrollTo("reservation")}
            className="bg-accent text-primary-foreground hover:bg-accent/90 rounded-none px-6"
          >
            Reserve a Table
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-secondary flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.id)}
                className="text-2xl font-serif text-primary hover:text-accent transition-colors"
              >
                {link.name}
              </button>
            ))}
            <div className="flex flex-col gap-4 mt-8 items-center">
              <a
                href="tel:+919818114833"
                className="text-lg font-medium text-foreground hover:text-accent transition-colors"
              >
                +91 9818114833
              </a>
              <Button
                onClick={() => scrollTo("reservation")}
                className="bg-accent text-primary-foreground hover:bg-accent/90 rounded-none px-8 py-6 text-lg"
              >
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
