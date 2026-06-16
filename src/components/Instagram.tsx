import { motion } from "framer-motion";
import { Instagram as InstagramIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Instagram() {
  const images = [
    "/images/experience-2.png",
    "/images/menu-2.png",
    "/images/gallery-1.png",
    "/images/menu-1.png",
    "/images/experience-1.png",
    "/images/experience-3.png",
  ];

  return (
    <section className="py-24 bg-secondary border-t border-primary/10">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <InstagramIcon className="w-10 h-10 mx-auto text-accent mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-4">Follow Our Story</h2>
          <p className="text-foreground/70 mb-6">@kakhagacafe</p>
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-secondary rounded-none px-8"
            onClick={() => window.open("https://www.instagram.com/kakhagacafe/", "_blank")}
          >
            Follow on Instagram
          </Button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {images.map((src, i) => (
            <motion.a
              href="https://www.instagram.com/kakhagacafe/"
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group aspect-square block overflow-hidden"
            >
              <img src={src} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <InstagramIcon className="text-accent w-8 h-8" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
