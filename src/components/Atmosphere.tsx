import { motion } from "framer-motion";

export default function Atmosphere() {
  const cards = [
    "Comfortable Seating",
    "Perfect for Meetings",
    "Family Gatherings",
    "Casual Hangouts",
    "Date Nights",
  ];

  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/atmosphere.png"
          alt="Cafe Atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-6xl text-secondary font-bold mb-12"
        >
          The Perfect Space<br />For Every Moment
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary/10 backdrop-blur-sm border border-secondary/20 px-6 py-3 rounded-full text-secondary font-medium tracking-wide"
            >
              {card}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
