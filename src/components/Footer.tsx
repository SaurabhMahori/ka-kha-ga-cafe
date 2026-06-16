import { Instagram, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0f2923] text-secondary/80 pt-20 pb-8 border-t border-accent/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col">
            <span className="font-serif text-3xl font-bold text-accent mb-2">KA KHA GA</span>
            <span className="font-serif italic text-sm tracking-widest text-secondary/60 mb-6">Exclusively Pure Veg</span>
            <p className="font-light text-sm leading-relaxed max-w-xs">
              A thoughtfully curated vegetarian cafe experience in Noida, bringing together great food and warm conversations.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl text-secondary mb-6">Contact</h4>
            <ul className="space-y-4 font-light text-sm">
              <li className="flex items-start gap-3 hover:text-accent transition-colors">
                <MapPin className="w-5 h-5 shrink-0 text-accent" />
                <span>PK-01, Sector 122,<br/>Noida, UP 201316</span>
              </li>
              <li className="flex items-center gap-3 hover:text-accent transition-colors">
                <Phone className="w-5 h-5 shrink-0 text-accent" />
                <a href="tel:+919818114833">+91 9818114833</a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-xl text-secondary mb-6">Navigation</h4>
            <ul className="space-y-3 font-light text-sm">
              {['Menu', 'Experience', 'Gallery', 'Reviews', 'Location'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollTo(item.toLowerCase())}
                    className="hover:text-accent transition-colors tracking-wide uppercase text-xs"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="font-serif text-xl text-secondary mb-6">Hours</h4>
            <ul className="space-y-3 font-light text-sm mb-8">
              <li className="flex justify-between border-b border-secondary/10 pb-2">
                <span>Monday - Sunday</span>
                <span className="text-secondary">9:00 AM - 11:00 PM</span>
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/kakhagacafe/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center hover:bg-accent hover:text-primary hover:border-accent transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light tracking-wide">
          <p>&copy; {new Date().getFullYear()} Ka Kha Ga Cafe. All rights reserved.</p>
          <p className="text-accent italic font-serif text-sm">Designed with Intention</p>
        </div>
      </div>
    </footer>
  );
}
