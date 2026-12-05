import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { navItems } from '../data';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 w-full z-50 bg-white/85 dark:bg-[#050505]/85 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-4 md:py-5 flex items-center justify-between gap-6">
        <a
          href="#"
          className="text-base md:text-lg font-black tracking-tight text-black dark:text-white hover:text-[#0891B2] dark:hover:text-[#27CCE0] transition-colors font-display whitespace-nowrap shrink-0"
        >
          RAPHAEL <span className="text-[#0891B2] dark:text-[#27CCE0]">ADAMU</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300 hover:text-[#0891B2] dark:hover:text-[#27CCE0] transition-colors duration-200 font-semibold whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white hover:text-[#0891B2] dark:hover:text-[#27CCE0] hover:border-[#0891B2]/40 dark:hover:border-[#27CCE0]/40 transition-colors cursor-pointer"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-5 py-2.5 border border-[#0891B2] dark:border-[#27CCE0] text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.2em] hover:bg-[#0891B2] dark:hover:bg-[#27CCE0] hover:text-white dark:hover:text-black transition-all duration-300 rounded-full font-bold whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white hover:text-[#0891B2] dark:hover:text-[#27CCE0] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-black/5 dark:border-white/5 bg-white dark:bg-[#050505]"
          >
            <nav className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-zinc-800 dark:text-zinc-200 hover:text-[#0891B2] dark:hover:text-[#27CCE0] font-semibold py-1.5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#27CCE0] text-black text-xs uppercase tracking-[0.2em] font-bold"
              >
                Hire Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
