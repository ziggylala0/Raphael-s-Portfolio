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
    className={`absolute flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-black/15 dark:border-white/10 bg-white/95 dark:bg-black/40 backdrop-blur-sm text-[8px] md:text-[10px] uppercase tracking-widest font-medium text-zinc-800 dark:text-white/80 shadow-sm dark:shadow-none z-20 transition-colors duration-300 ${position}`}
  >
    <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full`} style={{ backgroundColor: color }} />
    {text}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 md:pt-32 md:pb-10 overflow-hidden bg-white dark:bg-[#050505] transition-colors duration-300">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #27CCE0 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      {/* Floating Elements - Arranged vertically on sides */}
      {/* Left Column - Hidden on mobile to avoid overlap, shown on md+ */}
      <div className="hidden md:block">
        <FloatingTag text="Conversion Design" color="#27CCE0" position="left-[5%] lg:left-[8%] top-[18%]" delay={0.2} />
        <FloatingTag text="AI Visuals" color="#27CCE0" position="left-[7%] lg:left-[10%] top-[33%]" delay={0.4} />
        <FloatingTag text="Brand Authority" color="#27CCE0" position="left-[5%] lg:left-[8%] top-[48%]" delay={0.6} />
        <FloatingTag text="Ad Creative" color="#27CCE0" position="left-[7%] lg:left-[11%] top-[63%]" delay={0.8} />
        <FloatingTag text="Visual Strategy" color="#27CCE0" position="left-[6%] lg:left-[9%] top-[76%]" delay={1.0} />
      </div>

      {/* Right Column - Hidden on mobile to avoid overlap, shown on md+ */}
      <div className="hidden md:block">
        <FloatingTag text="Scroll-Stopping" color="#27CCE0" position="right-[5%] lg:right-[8%] top-[18%]" delay={0.3} />
        <FloatingTag text="High ROI" color="#27CCE0" position="right-[7%] lg:right-[10%] top-[33%]" delay={0.5} />
        <FloatingTag text="Art Direction" color="#27CCE0" position="right-[5%] lg:right-[8%] top-[48%]" delay={0.7} />
        <FloatingTag text="Digital Craft" color="#27CCE0" position="right-[7%] lg:right-[11%] top-[63%]" delay={0.9} />
      </div>

      {/* Mobile Floating Tags - Fewer and strategically placed */}
      <div className="md:hidden">
        <FloatingTag text="Conversion" color="#27CCE0" position="left-[5%] top-[14%]" delay={0.2} />
        <FloatingTag text="AI Visuals" color="#27CCE0" position="right-[5%] top-[20%]" delay={0.4} />
        <FloatingTag text="Ad Creative" color="#27CCE0" position="left-[5%] top-[74%]" delay={0.6} />
        <FloatingTag text="Brand Craft" color="#27CCE0" position="right-[5%] top-[78%]" delay={0.8} />
      </div>

      <div className="flex-1 flex items-center justify-center py-12 md:py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 border border-[#0891B2]/25 dark:border-[#27CCE0]/20 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#27CCE0]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#0E7490] dark:text-[#27CCE0] font-semibold">Available for Select Projects</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-black dark:text-white mb-6 md:mb-8 leading-[1.05] md:leading-[0.92]"
          >
            DESIGNS THAT <br /> 
            <span className="text-zinc-600 dark:text-zinc-500">CAPTURE &amp;</span> 
            <span className="text-[#0891B2] dark:text-[#27CCE0]"> CONVERT</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-2xl mx-auto text-zinc-700 dark:text-zinc-300 text-base md:text-xl font-normal dark:font-light leading-relaxed mb-10 md:mb-12"
          >
            I’m Raphael Adamu. I blend conversion-driven design, scroll-stopping motion ads, and AI visual production to help ambitious brands earn instant trust and turn attention into revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a 
              href="#work"
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 flex items-center gap-2"
            >
              View Proven Work
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
            </motion.a>
            <motion.a 
              href="https://wa.link/d7zv3u"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-black/15 dark:border-white/15 text-black dark:text-white rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:border-[#27CCE0] hover:text-[#27CCE0] transition-all duration-300"
            >
              Book a Project
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom - Aligned Horizontal Line and Stats Section */}
      <div className="relative z-20 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
          <div 
            id="stats"
            data-testid="stats-section"
            className="flex justify-between items-center text-zinc-700 dark:text-zinc-400 border-t border-black/10 dark:border-white/10 pt-6 md:pt-8"
          >
            <div className="flex items-center gap-8 sm:gap-12">
              <div>
                <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight">
                  <CountUp end={24} suffix="+" duration={1600} />
                </p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">Projects Done</p>
              </div>
              <div className="h-8 w-px bg-black/15 dark:bg-white/10" />
              <div>
                <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight">
                  <CountUp end={10} suffix="+" duration={1600} />
                </p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">Clients</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-zinc-600 dark:text-zinc-400 font-medium">
              Scroll to explore <ArrowDownRight className="w-3 h-3 text-[#0E7490] dark:text-[#27CCE0]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
