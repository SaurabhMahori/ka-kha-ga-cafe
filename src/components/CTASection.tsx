import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/cta-bg.png"
          alt="Premium background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-secondary font-bold mb-8 max-w-4xl mx-auto leading-tight"
        >
          Ready for a Vegetarian Experience Like No Other?
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => scrollTo("reservation")}
            className="bg-accent text-primary-foreground hover:bg-accent/90 rounded-none px-10 py-6 text-lg tracking-wide min-w-[200px]"
          >
            Reserve Now
          </Button>
          <Button
            variant="outline"
            className="bg-transparent border-secondary text-secondary hover:bg-secondary hover:text-primary rounded-none px-10 py-6 text-lg tracking-wide min-w-[200px]"
            onClick={() => window.location.href = "tel:+919818114833"}
          >
            Call Us
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
