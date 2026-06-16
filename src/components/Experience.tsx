import { motion } from "framer-motion";

export default function Experience() {
  const highlights = [
    { title: "Freshly Prepared", desc: "Every dish crafted with the finest ingredients" },
    { title: "Premium Coffee", desc: "Artisanal roasts and expert baristas" },
    { title: "Cozy Ambience", desc: "A space designed for comfort and connection" },
  ];

  return (
    <section id="experience" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h4 className="text-accent font-serif italic text-xl mb-4 tracking-wider">The Signature Experience</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary font-bold mb-8 leading-tight">
              Where Pure Veg<br />Meets Premium.
            </h2>
            <p className="text-foreground/80 text-lg mb-10 leading-relaxed font-light">
              Ka Kha Ga Cafe redefines vegetarian dining. We believe that plant-based cuisine deserves the highest level of culinary craftsmanship, presented in an environment that feels both luxurious and welcoming.
            </p>
            
            <div className="space-y-6">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5" />
                  <div>
                    <h3 className="font-serif text-xl text-primary font-semibold">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Collage */}
          <div className="order-1 lg:order-2 relative h-[600px] w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 right-0 w-3/4 h-3/4 z-10"
            >
              <img
                src="/images/experience-1.png"
                alt="Premium Vegetarian Plating"
                className="w-full h-full object-cover shadow-2xl border-4 border-secondary"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 left-0 w-3/5 h-2/3 z-20"
            >
              <img
                src="/images/experience-2.png"
                alt="Gourmet Avocado Toast"
                className="w-full h-full object-cover shadow-2xl border-4 border-secondary"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 z-30"
            >
              <img
                src="/images/experience-3.png"
                alt="Latte Art"
                className="w-full h-full object-cover shadow-xl border-4 border-secondary rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
