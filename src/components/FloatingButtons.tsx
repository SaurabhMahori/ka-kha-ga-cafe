import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function FloatingButtons() {
  return (
    <>
      {/* Call Button - Bottom Left */}
      <a
        href="tel:+919818114833"
        className="fixed bottom-6 left-6 z-50 bg-primary text-secondary border border-accent/30 shadow-2xl rounded-full px-5 py-3 flex items-center gap-2 hover:bg-accent hover:text-primary transition-all duration-300 group"
        data-testid="floating-call"
      >
        <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium tracking-wide text-sm hidden md:inline-block">Call Now</span>
      </a>

      {/* WhatsApp Button - Bottom Right */}
      <a
        href="https://wa.me/919818114833"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white shadow-2xl rounded-full p-4 flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        data-testid="floating-whatsapp"
        title="Chat on WhatsApp"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>
    </>
  );
}
