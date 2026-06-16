import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-secondary text-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h4 className="text-accent font-serif italic text-xl mb-4 tracking-wider">Find Us</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Location & Contact</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:h-[500px]">
          {/* Address Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 bg-primary text-secondary p-8 flex flex-col justify-center border-l-4 border-accent"
          >
            <h3 className="font-serif text-2xl font-semibold mb-8">Ka Kha Ga Cafe</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-accent shrink-0" />
                <p className="text-secondary/80 font-light leading-relaxed">
                  PK-01, Sector 122,<br />
                  Noida, Uttar Pradesh<br />
                  201316
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-accent shrink-0" />
                <a href="tel:+919818114833" className="text-secondary/80 hover:text-accent transition-colors">
                  +91 9818114833
                </a>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-accent shrink-0" />
                <div className="text-secondary/80 font-light">
                  <p>Mon-Sun: 9:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3 h-[400px] lg:h-full bg-muted relative border border-primary/10"
          >
            <iframe
              src="https://maps.google.com/maps?q=PK-01+Sector+122+Noida+Uttar+Pradesh+201316&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ka Kha Ga Cafe Location"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
