import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Dee Mash",
    text: "Highly recommend this salon. Great service AND products. Will be going back",
  },
  {
    name: "Toda Shokane",
    text: "Absolutely the best salon experience I've ever had. The attention to detail and level of care is unmatched.",
  },
  {
    name: "Solomon",
    text: "Lebo and her team are true artists. A luxurious oasis in Johannesburg South. I always leave feeling refreshed and incredibly confident.",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-stone-900 text-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.2em] uppercase text-stone-400 mb-4"
        >
          Rated 5.0 Stars on Google
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif mb-20"
        >
          Client Stories
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="flex space-x-1 mb-6 text-stone-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-stone-300 font-light leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              <span className="text-sm tracking-widest uppercase font-medium">
                — {testimonial.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
