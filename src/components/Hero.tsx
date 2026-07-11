import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop"
          alt="Luxury Hair Salon Interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Elegant overlay to ensure text readability while keeping it light and luxurious */}
        <div className="absolute inset-0 bg-stone-100/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50/80 via-transparent to-stone-50/30"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm md:text-base tracking-[0.3em] uppercase text-stone-800 mb-6"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-stone-900 mb-8 leading-tight"
        >
          Lebo's Salon
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-stone-700 max-w-2xl mx-auto mb-10 font-light"
        >
          Experience the epitome of luxury hair care. Where artistry meets elegance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="#services"
            className="inline-block px-10 py-4 bg-stone-900 text-stone-50 text-sm tracking-widest uppercase hover:bg-stone-800 transition-colors"
          >
            Discover Our Services
          </a>
        </motion.div>
      </div>
    </section>
  );
}
