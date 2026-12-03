import { motion } from 'motion/react';
import { Brain, Palette, Sparkles, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'AI Content & Ad Production',
    description: 'Thumb-stopping AI visuals, campaign concepts, and product imagery engineered to lower acquisition costs and command attention in crowded feeds.',
    cta: 'Launch a Campaign',
    icon: Brain,
    isAccent: true
  },
  {
    title: 'Brand Identity & Design',
    description: 'Authority-building visual systems, luxury branding, and high-clarity marketing assets that position your business as the obvious category leader.',
    cta: 'Elevate Your Brand',
    icon: Palette,
    isAccent: false
  },
  {
    title: 'Conversion Art Direction',
    description: 'End-to-end visual storytelling, motion ads, and high-converting web experiences designed to guide prospects from first click to checkout.',
    cta: 'Book Direction',
    icon: Sparkles,
    isAccent: true
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#27CCE0]/5 rounded-full blur-[120px] -mr-48 -mt-48" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="mb-16 md:mb-20">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
          >
            How I Help You Grow
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-7xl font-bold tracking-tighter text-black dark:text-white"
          >
            CREATIVE THAT <span className="text-zinc-500 dark:text-zinc-600">PERFORMS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 md:p-10 rounded-3xl bg-zinc-100/80 dark:bg-zinc-900/30 border border-black/10 dark:border-white/5 hover:border-[#0891B2]/40 dark:hover:border-[#27CCE0]/30 transition-all duration-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-900/50 flex flex-col"
            >
              <div 
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                  service.isAccent
                    ? 'bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0]'
                    : 'bg-black/5 dark:bg-white/10 text-black dark:text-white'
                }`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold text-black dark:text-white mb-4 group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed mb-10 flex-1 group-hover:text-black dark:group-hover:text-zinc-200 transition-colors">
                {service.description}
              </p>
              
              <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-zinc-700 dark:text-white/60 group-hover:text-[#0E7490] dark:group-hover:text-[#27CCE0] transition-all">
                {service.cta} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
