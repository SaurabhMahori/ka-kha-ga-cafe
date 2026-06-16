import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    "/images/experience-1.png",
    "/images/experience-2.png",
    "/images/experience-3.png",
    "/images/menu-1.png",
    "/images/menu-2.png",
    "/images/menu-3.png",
    "/images/gallery-1.png",
    "/images/atmosphere.png",
  ];

  return (
    <section id="gallery" className="py-24 bg-primary text-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h4 className="text-accent font-serif italic text-xl mb-4 tracking-wider">Visual Journey</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Our Gallery</h2>
          <div className="h-1 bg-accent mx-auto w-16" />
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
              className="break-inside-avoid relative group overflow-hidden border border-secondary/10"
            >
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 border-2 border-transparent group-hover:border-accent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
