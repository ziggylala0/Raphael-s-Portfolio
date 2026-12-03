import { motion } from 'motion/react';
import { Brain, Palette, Sparkles, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'AI Content Creation',
    description: 'Leveraging cutting-edge AI models to generate high-fidelity visuals, copy, and creative assets that push boundaries.',
    icon: Brain,
    color: '#27CCE0'
  },
  {
    title: 'Graphic Design',
    description: 'Crafting minimalist, high-end brand identities, marketing materials, and visual systems with a focus on luxury aesthetics.',
    icon: Palette,
    color: '#FFFFFF'
  },
  {
    title: 'Art Direction',
    description: 'Defining the visual language and creative vision for high-impact brand campaigns and digital storytelling.',
    icon: Sparkles,
    color: '#27CCE0'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#27CCE0]/5 rounded-full blur-[120px] -mr-48 -mt-48" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4"
          >
            My Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-7xl font-bold tracking-tighter text-black dark:text-white"
          >
            SOLUTIONS <span className="text-zinc-400 dark:text-zinc-600">I PROVIDE</span>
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
              className="group p-10 rounded-3xl bg-zinc-100 dark:bg-zinc-900/30 border border-black/5 dark:border-white/5 hover:border-[#27CCE0]/30 transition-all duration-500 hover:bg-zinc-200 dark:hover:bg-zinc-900/50"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                style={{ backgroundColor: `${service.color}10`, color: service.color }}
              >
                <service.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold text-black dark:text-white mb-4 group-hover:text-[#27CCE0] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-zinc-600 dark:text-zinc-500 font-light leading-relaxed mb-10 group-hover:text-zinc-800 dark:group-hover:text-zinc-400 transition-colors">
                {service.description}
              </p>
              
              <a href="#contact" className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 group-hover:text-[#27CCE0] transition-all">
                Inquire <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
