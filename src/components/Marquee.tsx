import { motion } from 'motion/react';

const words = [
  'GRAPHIC DESIGN',
  'VISUAL IDENTITY',
  'AI CONTENT',
  'BRANDING',
  'CREATIVE DIRECTION',
  'DIGITAL ART',
  'CONCEPT ART',
];

export default function Marquee() {
  return (
    <div className="py-20 bg-zinc-50 dark:bg-black overflow-hidden border-y border-black/5 dark:border-white/5 relative transition-colors duration-300">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          className="flex items-center gap-20 pr-20"
        >
          {words.concat(words).map((word, i) => (
            <div key={i} className="flex items-center gap-20">
              <span className="text-6xl md:text-8xl font-black tracking-tighter text-transparent font-display" style={{ WebkitTextStroke: '1px var(--stroke-color)' }}>
                <style dangerouslySetInnerHTML={{ __html: `
                  :root { --stroke-color: rgba(0,0,0,0.1); }
                  .dark { --stroke-color: rgba(255,255,255,0.1); }
                `}} />
                {word}
              </span>
              <div className="w-4 h-4 rounded-full bg-[#27CCE0]" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
