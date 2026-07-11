import { motion } from 'motion/react';

const services = [
  {
    category: "Cut & Style",
    items: [
      { name: "Women's Haircut", price: "from $85" },
      { name: "Men's Haircut", price: "from $55" },
      { name: "Blowdry & Style", price: "from $65" },
      { name: "Special Event Styling", price: "from $120" },
    ]
  },
  {
    category: "Color",
    items: [
      { name: "Single Process Color", price: "from $110" },
      { name: "Partial Highlights", price: "from $160" },
      { name: "Full Highlights", price: "from $220" },
      { name: "Balayage / Ombre", price: "from $250" },
      { name: "Color Correction", price: "by consultation" },
    ]
  },
  {
    category: "Treatments",
    items: [
      { name: "Deep Conditioning", price: "$45" },
      { name: "Keratin Smoothing", price: "from $300" },
      { name: "Scalp Treatment", price: "$65" },
      { name: "Olaplex Add-on", price: "$35" },
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-stone-500 mb-4"
          >
            Menu
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-stone-900"
          >
            Our Services
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-12">
          {services.map((group, groupIdx) => (
            <motion.div 
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: groupIdx * 0.2, duration: 0.8 }}
            >
              <h4 className="text-2xl font-serif text-stone-900 mb-8 border-b border-stone-200 pb-4">
                {group.category}
              </h4>
              <ul className="space-y-6">
                {group.items.map((item) => (
                  <li key={item.name} className="flex justify-between items-baseline group">
                    <span className="text-stone-700 font-light group-hover:text-stone-900 transition-colors">{item.name}</span>
                    <div className="flex-1 mx-4 border-b border-dotted border-stone-300"></div>
                    <span className="text-stone-900 tracking-wide text-sm">{item.price}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-stone-500 italic mb-6">Complimentary consultations are available for all services.</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 border border-stone-900 text-stone-900 text-sm tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors"
          >
            Book an Appointment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
