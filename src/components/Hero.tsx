import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import CountUp from './CountUp';

const FloatingTag = ({
  text,
  position,
  delay,
}: {
  text: string;
  position: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{
      opacity: 1,
      scale: 1,
      y: [0, -8, 0],
    }}
    transition={{
      opacity: { duration: 0.9, delay },
      scale: { duration: 0.9, delay },
      y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
    }}
    className={`absolute px-3.5 py-1.5 rounded-full border border-black/15 dark:border-white/10 bg-white/95 dark:bg-black/50 backdrop-blur-sm text-[9px] md:text-[10px] uppercase tracking-widest font-medium text-zinc-800 dark:text-white/80 shadow-sm dark:shadow-none z-20 transition-colors duration-300 whitespace-nowrap ${position}`}
  >
    {text}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-10 overflow-hidden bg-white dark:bg-[#050505] transition-colors duration-300">
      {/* Subtle Background Grid */}
      <div
        className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #27CCE0 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Side Floating Disciplines - Desktop */}
      <div className="hidden xl:block">
        <FloatingTag text="AI Content Creation" position="left-[5%] top-[20%]" delay={0.2} />
        <FloatingTag text="Graphic Design" position="left-[7%] top-[35%]" delay={0.35} />
        <FloatingTag text="Video Editing" position="left-[5%] top-[50%]" delay={0.5} />
        <FloatingTag text="UGC Ads" position="left-[7%] top-[65%]" delay={0.65} />
      </div>

      <div className="hidden xl:block">
        <FloatingTag text="Brand Identity" position="right-[5%] top-[20%]" delay={0.25} />
        <FloatingTag text="AI Video Production" position="right-[7%] top-[35%]" delay={0.4} />
        <FloatingTag text="Web Design" position="right-[5%] top-[50%]" delay={0.55} />
        <FloatingTag text="Digital Marketing" position="right-[7%] top-[65%]" delay={0.7} />
      </div>

      <div className="flex-1 flex items-center justify-center py-10 md:py-16 relative z-10">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 text-center w-full">
          {/* Positioning & Remote Availability */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 space-y-2.5"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-zinc-700 dark:text-zinc-300 font-semibold">
              RAPHAEL ADAMU <span className="text-zinc-400 dark:text-zinc-600 mx-1.5">|</span> AI CONTENT CREATOR &amp; DIGITAL CREATIVE SPECIALIST
            </p>
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 border border-[#0891B2]/25 dark:border-[#27CCE0]/25">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#0E7490] dark:text-[#27CCE0] font-bold">
                AVAILABLE FOR REMOTE OPPORTUNITIES – FULL-TIME &amp; PART-TIME
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-black dark:text-white mb-6 md:mb-8 leading-[1.02] md:leading-[0.94] text-balance"
          >
            DESIGN THAT <br />
            <span className="text-zinc-600 dark:text-zinc-500">CAPTURES &amp;</span>
            <span className="text-[#0891B2] dark:text-[#27CCE0]"> CONVERTS</span>
          </motion.h1>

          {/* Supporting Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl mx-auto text-zinc-700 dark:text-zinc-300 text-base md:text-xl font-normal dark:font-light leading-relaxed mb-10 md:mb-12"
          >
            I&apos;m Raphael Adamu, an AI Content Creator and Digital Creative Specialist. I combine AI-powered content creation, graphic design, video editing and digital marketing to help brands communicate effectively and connect with their audiences.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#work"
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              See My Work
              <ArrowDownRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-4 border border-black/20 dark:border-white/20 text-black dark:text-white rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:border-[#0891B2] dark:hover:border-[#27CCE0] hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-all duration-300 inline-flex items-center justify-center whitespace-nowrap shrink-0"
            >
              Hire Me
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom - Stats Section */}
      <div className="relative z-20 w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
          <div
            id="stats"
            data-testid="stats-section"
            className="flex justify-between items-center text-zinc-700 dark:text-zinc-400 border-t border-black/10 dark:border-white/10 pt-6 md:pt-8"
          >
            <div className="flex items-center gap-8 sm:gap-12">
              <div>
                <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight tabular-nums">
                  <CountUp end={24} suffix="+" duration={1600} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">
                  Projects Done
                </p>
              </div>
              <div className="h-8 w-px bg-black/15 dark:bg-white/10" />
              <div>
                <p className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-display tracking-tight tabular-nums">
                  <CountUp end={10} suffix="+" duration={1600} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium mt-1">
                  Clients
                </p>
              </div>
            </div>
            <a
              href="#about"
              className="hidden sm:inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-zinc-600 dark:text-zinc-400 hover:text-[#0E7490] dark:hover:text-[#27CCE0] font-medium transition-colors"
            >
              Scroll to explore <ArrowDownRight className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#27CCE0]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
