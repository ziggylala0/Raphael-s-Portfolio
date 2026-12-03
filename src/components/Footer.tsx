import { motion } from 'motion/react';
import { ArrowUpRight, Youtube, Twitter, Instagram, Music2, Share2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Footer() {
  const { showToast } = useToast();
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Raphael Adamu | Designer & AI Content Creator',
        text: 'Check out Raphael Adamu\'s professional portfolio!',
        url: window.location.href,
      }).catch(console.error);
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!', 'success');
    }
  };

  const socials = [
    { icon: Twitter, href: "https://x.com/createwithziggy", label: "X" },
    { icon: Instagram, href: "https://www.instagram.com/createwithziggy?stkn=MTJxanh6aTV0NHU2Yg==", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/@vexa_animations?si=vX5UhCu-NHk4eOVT", label: "YouTube" },
    { icon: Music2, href: "https://www.tiktok.com/@createwithziggy", label: "TikTok" },
  ];

  return (
    <footer className="py-24 md:py-32 bg-white dark:bg-[#050505] border-t border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-8xl font-bold tracking-tighter text-black dark:text-white mb-10 leading-[0.88]"
            >
              READY TO <span className="text-[#0891B2] dark:text-[#27CCE0]">SCALE</span> <br /> YOUR BRAND?
            </motion.h2>
            <p className="text-zinc-700 dark:text-zinc-300 text-lg md:text-xl font-normal dark:font-light mb-12 max-w-md leading-relaxed">
              Have a launch, campaign, or rebrand in mind? Let’s build high-converting visuals that set your business apart.
            </p>
            <motion.a 
              href="https://wa.link/d7zv3u" 
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 sm:gap-4 text-base sm:text-2xl md:text-4xl font-medium text-black dark:text-white hover:text-[#16A34A] dark:hover:text-[#25D366] transition-colors group underline underline-offset-[10px] decoration-zinc-300 dark:decoration-zinc-800 hover:decoration-[#16A34A] dark:hover:decoration-[#25D366]"
            >
              Start a WhatsApp Chat
              <ArrowUpRight className="w-5 h-5 sm:w-8 sm:h-8 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2 shrink-0" />
            </motion.a>
          </div>

          <div className="flex flex-col gap-12 lg:items-end">
            <div className="flex flex-wrap gap-4 md:gap-6 justify-start lg:justify-end">
              {socials.map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-full border border-black/15 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-[#0891B2] dark:hover:text-[#27CCE0] hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-all duration-300 relative group"
                >
                  <social.icon className="w-6 h-6" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] uppercase tracking-widest text-[#0E7490] dark:text-[#27CCE0] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-semibold">
                    {social.label}
                  </span>
                </motion.a>
              ))}
              
              <motion.button 
                onClick={handleShare}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 rounded-full border border-black/15 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-[#0891B2] dark:hover:text-[#27CCE0] hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-all duration-300 relative group cursor-pointer"
              >
                <Share2 className="w-6 h-6" />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] uppercase tracking-widest text-[#0E7490] dark:text-[#27CCE0] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-semibold">
                  Share
                </span>
              </motion.button>
            </div>
            
            <div className="text-zinc-600 dark:text-zinc-500 text-sm font-medium dark:font-light uppercase tracking-[0.2em] lg:text-right pt-4">
              <p>© 2026 RAPHAEL ADAMU. ALL RIGHTS RESERVED.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
