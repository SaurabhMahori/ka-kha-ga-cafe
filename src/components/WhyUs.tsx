import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Sparkles, Heart, Star } from "lucide-react";

export default function WhyUs() {
  const reasons = [
    { title: "Exclusively Veg", desc: "A 100% pure vegetarian kitchen, ensuring absolute purity and peace of mind.", icon: <Leaf className="w-6 h-6" /> },
    { title: "Hygienic Preparation", desc: "State-of-the-art kitchen facilities maintaining the highest standards of cleanliness.", icon: <ShieldCheck className="w-6 h-6" /> },
    { title: "Quality Ingredients", desc: "Sourced locally and globally to bring the finest flavors to your table.", icon: <Sparkles className="w-6 h-6" /> },
    { title: "Great Ambience", desc: "A luxurious, curated environment perfect for every occasion.", icon: <Star className="w-6 h-6" /> },
    { title: "Friendly Service", desc: "Warm hospitality that makes you feel right at home.", icon: <Heart className="w-6 h-6" /> },
  ];

  return (
    <section className="py-24 bg-secondary text-foreground overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-serif italic text-xl mb-4 tracking-wider"
            >
              The Philosophy
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-primary font-bold mb-6 leading-tight"
            >
              Why People Love Ka Kha Ga
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground/70 font-light leading-relaxed mb-8"
            >
              We don't just serve food; we craft experiences. Every detail of our cafe is designed to provide you with an unforgettable culinary journey.
            </motion.p>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex gap-4 items-start"
              >
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent shrink-0 border border-primary/10">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2">{reason.title}</h3>
                  <p className="text-foreground/70 font-light text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
