import { motion } from "framer-motion";
import { Star, Leaf, UtensilsCrossed, Coffee } from "lucide-react";
import { useEffect, useState } from "react";

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start > value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function TrustBar() {
  const stats = [
    { icon: <Star className="w-6 h-6 text-accent" />, value: 357, suffix: "+", label: "Google Reviews" },
    { icon: <Star className="w-6 h-6 text-accent" fill="currentColor" />, value: 4.7, isFloat: true, label: "Star Rating" },
    { icon: <Coffee className="w-6 h-6 text-accent" />, text: "Premium Ambience" },
    { icon: <Leaf className="w-6 h-6 text-accent" />, text: "Exclusively Pure Veg" },
    { icon: <UtensilsCrossed className="w-6 h-6 text-accent" />, text: "Fresh Ingredients" },
  ];

  return (
    <section className="bg-primary py-8 border-y border-accent/20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              {stat.icon}
              <div className="flex flex-col">
                {stat.value !== undefined ? (
                  <>
                    <span className="font-serif text-2xl font-bold text-secondary flex items-baseline">
                      {stat.isFloat ? stat.value : <AnimatedCounter value={stat.value} />}
                      {stat.suffix && <span className="text-xl">{stat.suffix}</span>}
                    </span>
                    <span className="text-secondary/70 text-xs tracking-wider uppercase">{stat.label}</span>
                  </>
                ) : (
                  <span className="font-serif text-lg text-secondary tracking-wide">{stat.text}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
