import { motion } from "framer-motion";
import { Coffee, Pizza, Sandwich, CupSoda, Croissant, CakeSlice, Salad, Utensils } from "lucide-react";

export default function MenuCategories() {
  const categories = [
    { name: "Coffee & Beverages", icon: <Coffee className="w-8 h-8" /> },
    { name: "Mocktails", icon: <CupSoda className="w-8 h-8" /> },
    { name: "Artisanal Pizza", icon: <Pizza className="w-8 h-8" />, bg: "/images/menu-1.png" },
    { name: "Gourmet Pasta", icon: <Utensils className="w-8 h-8" />, bg: "/images/menu-3.png" },
    { name: "Sandwiches", icon: <Sandwich className="w-8 h-8" /> },
    { name: "Burgers", icon: <Salad className="w-8 h-8" /> },
    { name: "Indian Snacks", icon: <Croissant className="w-8 h-8" /> },
    { name: "Desserts", icon: <CakeSlice className="w-8 h-8" />, bg: "/images/menu-2.png" },
    { name: "Signature Specials", icon: <Star className="w-8 h-8" /> },
  ];

  return (
    <section id="menu" className="py-24 bg-primary text-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-serif italic text-xl mb-4 tracking-wider"
          >
            Culinary Art
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold mb-6"
          >
            Explore Our Menu
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "60px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-1 bg-accent mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden bg-primary-foreground/5 border border-secondary/10 hover:border-accent transition-all duration-500 cursor-pointer h-48 flex flex-col items-center justify-center text-center p-6"
            >
              {cat.bg && (
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
                  <img src={cat.bg} alt={cat.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/40 transition-colors duration-500" />
                </div>
              )}
              <div className="relative z-10 text-accent group-hover:scale-110 transition-transform duration-500 mb-4">
                {cat.icon}
              </div>
              <h3 className="relative z-10 font-serif text-xl font-medium tracking-wide group-hover:text-accent transition-colors">
                {cat.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
