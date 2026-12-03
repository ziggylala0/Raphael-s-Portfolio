import { motion } from 'motion/react';
import CountUp from './CountUp';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden group shadow-2xl dark:shadow-none"
          >
            <img 
              src="https://i.ibb.co/fYYLBngw/my-pic.jpg" 
              alt="Raphael Adamu" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="max-w-xl text-left">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Strategy Meets Execution
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter text-black dark:text-white mb-8 leading-[0.95]"
            >
              DESIGN BUILT <br /> <span className="text-zinc-500 dark:text-zinc-600">TO</span> CONVERT
            </motion.h2>
            <div className="space-y-6 text-zinc-700 dark:text-zinc-300 text-base md:text-lg font-normal dark:font-light leading-relaxed">
              <p>
                I’m Raphael Adamu—a designer and AI content creator focused on one outcome: making your brand impossible to ignore and effortless to buy from.
              </p>
              <p>
                Great visuals aren’t decoration; they’re a growth lever. By pairing conversion psychology with sharp graphic design and next-gen AI production, I craft brand assets that earn credibility in seconds and drive measurable action.
              </p>
              <p>
                From scroll-stopping motion ads and high-converting web experiences to cohesive brand identities, every deliverable is built to sharpen your positioning and maximize return on attention.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-black/10 dark:border-white/10">
              <div>
                <p className="text-black dark:text-white text-3xl font-bold font-display">
                  <CountUp end={100} suffix="%" duration={1600} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">Conversion-Led Craft</p>
              </div>
              <div>
                <p className="text-black dark:text-white text-3xl font-bold font-display">
                  <CountUp end={2026} duration={1800} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">AI-First Creative Stack</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
