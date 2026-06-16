import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { useEffect } from "react";

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const reviews = [
    { name: "Aarav Sharma", text: "Absolutely phenomenal experience! The finest vegetarian food in Noida. The ambience is incredibly premium." },
    { name: "Priya Singh", text: "Their mocktails and artisanal pizzas are a must-try. You can really taste the quality of the ingredients." },
    { name: "Rohan Gupta", text: "The perfect place for a quiet evening. Beautiful interiors and exceptional service. 5 stars all the way." },
    { name: "Neha Verma", text: "I've never seen such a beautifully designed vegetarian cafe. It feels like a luxury dining experience." },
    { name: "Vikram Mehta", text: "Great coffee, wonderful atmosphere. A hidden gem for all the creatives looking for a peaceful spot." },
  ];

  return (
    <section id="reviews" className="py-24 bg-primary text-secondary overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h4 className="text-accent font-serif italic text-xl mb-4 tracking-wider">Testimonials</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">What Our Guests Say</h2>
        </div>

        <div className="max-w-4xl mx-auto" ref={emblaRef}>
          <div className="flex">
            {reviews.map((review, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] px-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-secondary text-primary p-8 md:p-12 text-center flex flex-col items-center border-t-4 border-accent relative"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 text-accent" fill="currentColor" />
                    ))}
                  </div>
                  <p className="font-serif text-xl md:text-2xl italic leading-relaxed mb-8">"{review.text}"</p>
                  <div className="w-10 h-[1px] bg-accent mb-4" />
                  <span className="font-medium tracking-wide uppercase text-sm">{review.name}</span>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
