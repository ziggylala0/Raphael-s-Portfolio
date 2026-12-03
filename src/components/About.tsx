import { motion } from 'motion/react';
import CountUp from './CountUp';

export default function About() {
  return (
    <section id="about" className="py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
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
              className="text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4"
            >
              The Mind Behind The Craft
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-tighter text-black dark:text-white mb-8"
            >
              CURIOSITY <br /> <span className="text-zinc-400 dark:text-zinc-600">MEETS</span> CREATIVITY
            </motion.h2>
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-lg font-light leading-relaxed">
              <p>
                I'm Raphael Adamu, a multidisciplinary designer driven by the challenge of bridging the gap between human intuition and machine intelligence. 
              </p>
              <p>
                With a deep background in Graphic Design and a passion for the evolving world of AI, I specialize in creating visual languages that are not only aesthetically striking but conceptually profound.
              </p>
              <p>
                Whether it's crafting a high-end brand identity or generating surreal digital environments through AI, my goal is always the same: to deliver "User Delight" through pristine minimalism and innovative execution.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <p className="text-black dark:text-white text-3xl font-bold font-display">
                  <CountUp end={2026} duration={1800} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500">Current Era</p>
              </div>
              <div>
                <p className="text-black dark:text-white text-3xl font-bold font-display">
                  <CountUp end={100} suffix="%" duration={1600} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500">Human & AI Synergy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
