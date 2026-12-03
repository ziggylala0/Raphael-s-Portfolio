import { motion } from 'motion/react';
import { navItems } from '../data';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-white/75 dark:bg-black/60 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-5 md:py-6 flex justify-between items-center">
        <motion.a 
          href="#" 
          whileTap={{ scale: 0.95 }}
          className="flex flex-col leading-[0.8] group shrink-0"
        >
          <span className="text-lg md:text-xl font-black tracking-tighter text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors font-display">RAPHAEL</span>
          <span className="text-lg md:text-xl font-black tracking-tighter text-[#0891B2] dark:text-[#27CCE0] group-hover:text-black dark:group-hover:text-white transition-colors font-display">ADAMU</span>
        </motion.a>
        
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <motion.a 
              key={item.label}
              href={item.href}
              whileTap={{ scale: 0.95 }}
              className="text-[10px] uppercase tracking-[0.3em] text-zinc-700 dark:text-zinc-400 hover:text-[#0891B2] dark:hover:text-[#27CCE0] transition-colors duration-300 font-semibold"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white hover:text-[#0891B2] dark:hover:text-[#27CCE0] hover:border-[#0891B2]/40 dark:hover:border-[#27CCE0]/40 transition-colors cursor-pointer"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </motion.button>

          <motion.a 
            href="https://wa.link/d7zv3u"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="px-4 md:px-6 py-2.5 border border-[#0891B2] dark:border-[#27CCE0] text-[#0E7490] dark:text-[#27CCE0] text-[9px] md:text-[10px] uppercase tracking-[0.2em] hover:bg-[#0891B2] dark:hover:bg-[#27CCE0] hover:text-white dark:hover:text-black transition-all duration-300 rounded-full font-bold whitespace-nowrap"
          >
            Hire Me
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
