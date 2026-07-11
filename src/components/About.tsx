import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] relative z-10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bfc620cb151?q=80&w=2070&auto=format&fit=crop" 
                alt="Stylist working on hair" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative offset background */}
            <div className="absolute -inset-4 bg-stone-200 z-0 translate-x-8 translate-y-8 hidden md:block"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:pl-8"
          >
            <h2 className="text-sm tracking-[0.2em] uppercase text-stone-500 mb-4">Our Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
              Elevating your natural beauty.
            </h3>
            <p className="text-stone-600 leading-relaxed mb-6 font-light">
              Located in Naturena, Johannesburg South, Lebo Hair Salon provides a sanctuary where you can relax, rejuvenate, and reinvent yourself. We believe that luxury is not just about the space, but the personalized experience and exceptional hair care.
            </p>
            <p className="text-stone-600 leading-relaxed mb-10 font-light">
              Our team of master stylists and colorists are dedicated to understanding your unique vision, using only the finest products to ensure your hair is not just beautiful, but radiantly healthy.
            </p>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Signature_placeholder.svg/1200px-Signature_placeholder.svg.png" 
              alt="Signature" 
              className="h-12 opacity-40 mix-blend-multiply"
            />
            <p className="mt-4 text-sm font-serif italic text-stone-500">Lebo, Founder & Master Stylist</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
