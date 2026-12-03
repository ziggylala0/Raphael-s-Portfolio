import { motion } from 'motion/react';
import { Sparkles, ArrowDownRight } from 'lucide-react';
import CountUp from './CountUp';

const FloatingTag = ({ text, color, position, delay }: { text: string, color: string, position: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: 1, 
      scale: 1,
      y: [0, -10, 0],
    }}
    transition={{ 
      opacity: { duration: 1, delay },
      scale: { duration: 1, delay },
      y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }}
    className={`absolute flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm text-[8px] md:text-[10px] uppercase tracking-widest text-white/70 z-20 ${position}`}
  >
    <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full`} style={{ backgroundColor: color }} />
    {text}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-white dark:bg-[#050505] transition-colors duration-300">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #27CCE0 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      {/* Floating Elements - Arranged vertically on sides */}
      {/* Left Column - Hidden on mobile to avoid overlap, shown on md+ */}
      <div className="hidden md:block">
        <FloatingTag text="Creative Flow" color="#27CCE0" position="left-[5%] lg:left-[10%] top-[20%]" delay={0.2} />
        <FloatingTag text="AI Mastery" color="#27CCE0" position="left-[7%] lg:left-[12%] top-[35%]" delay={0.4} />
        <FloatingTag text="Innovation" color="#27CCE0" position="left-[5%] lg:left-[10%] top-[50%]" delay={0.6} />
        <FloatingTag text="Art Direction" color="#27CCE0" position="left-[8%] lg:left-[14%] top-[65%]" delay={0.8} />
        <FloatingTag text="Pristine Design" color="#27CCE0" position="left-[6%] lg:left-[12%] top-[80%]" delay={1.0} />
      </div>

      {/* Right Column - Hidden on mobile to avoid overlap, shown on md+ */}
      <div className="hidden md:block">
        <FloatingTag text="User Delight" color="#27CCE0" position="right-[5%] lg:right-[10%] top-[20%]" delay={0.3} />
        <FloatingTag text="Minimalism" color="#27CCE0" position="right-[7%] lg:right-[12%] top-[35%]" delay={0.5} />
        <FloatingTag text="Strategy" color="#27CCE0" position="right-[5%] lg:right-[10%] top-[50%]" delay={0.7} />
        <FloatingTag text="Digital Vision" color="#27CCE0" position="right-[8%] lg:right-[14%] top-[65%]" delay={0.9} />
      </div>

      {/* Mobile Floating Tags - Fewer and strategically placed */}
      <div className="md:hidden">
        <FloatingTag text="Creative" color="#27CCE0" position="left-[5%] top-[15%]" delay={0.2} />
        <FloatingTag text="AI Mastery" color="#27CCE0" position="right-[5%] top-[25%]" delay={0.4} />
        <FloatingTag text="Design" color="#27CCE0" position="left-[5%] top-[75%]" delay={0.6} />
        <FloatingTag text="Minimalism" color="#27CCE0" position="right-[5%] top-[85%]" delay={0.8} />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#27CCE0]/10 border border-[#27CCE0]/20 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#27CCE0]" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#27CCE0]">Available for Freelance</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-3xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-black dark:text-white mb-6 md:mb-8 leading-[1.1] md:leading-[0.9]"
        >
          WELCOME TO <br /> 
          <span className="text-zinc-400 dark:text-zinc-500">MY CREATIVE</span> 
          <span className="text-[#27CCE0]"> WORLD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-xl mx-auto text-zinc-600 dark:text-zinc-400 text-base md:text-xl font-light mb-10 md:mb-12 px-4"
        >
          I am Raphael Adamu, a multidisciplinary designer crafting high-end digital experiences through AI and Graphic Design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <motion.a 
            href="#work"
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 flex items-center gap-2"
          >
            View My Work
            <ArrowDownRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
          </motion.a>
        </motion.div>
      </div>

      {/* Hero Bottom - Horizontal Line and Stats Section */}
      <div 
        id="stats"
        data-testid="stats-section"
        className="absolute bottom-6 md:bottom-10 left-0 w-full px-6 flex justify-between items-center text-zinc-500 dark:text-zinc-600 border-t border-black/5 dark:border-white/5 pt-6 md:pt-10 z-20"
      >
        <div className="flex items-center gap-6 sm:gap-10">
          <div>
            <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight">
              <CountUp end={24} suffix="+" duration={1600} />
            </p>
            <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Projects Done</p>
          </div>
          <div className="h-6 w-px bg-black/10 dark:bg-white/10" />
          <div>
            <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight">
              <CountUp end={10} suffix="+" duration={1600} />
            </p>
            <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Clients</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">
          Scroll to explore <ArrowDownRight className="w-3 h-3 text-[#27CCE0]" />
        </div>
      </div>
    </section>
  );
}
