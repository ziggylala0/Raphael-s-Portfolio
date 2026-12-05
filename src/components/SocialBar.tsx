import { motion } from 'motion/react';
import { Twitter, Youtube, Instagram, Music2, Share2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function SocialBar() {
  const { showToast } = useToast();
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Raphael Adamu | AI Content Creator & Digital Creative Specialist',
        text: 'Check out Raphael Adamu\'s professional portfolio!',
        url: window.location.href,
      }).catch(console.error);
    } else {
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
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-6">
      <div className="w-px h-20 bg-gradient-to-b from-transparent to-black/20 dark:to-white/10 mx-auto" />
      {socials.map((social, i) => (
        <motion.a
          key={i}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 5, color: '#0891B2' }}
          whileTap={{ scale: 0.9 }}
          className="text-zinc-700 dark:text-zinc-500 transition-colors relative group"
        >
          <social.icon className="w-5 h-5" />
          <span className="absolute left-full ml-4 top-1/2 -translate-y-1/2 text-[8px] uppercase tracking-widest text-[#0E7490] dark:text-[#27CCE0] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white/95 dark:bg-black/80 px-2 py-1 rounded backdrop-blur-sm border border-black/10 dark:border-[#27CCE0]/20 shadow-lg dark:shadow-none">
            {social.label}
          </span>
        </motion.a>
      ))}
      <motion.button
        onClick={handleShare}
        whileHover={{ x: 5, color: '#0891B2' }}
        whileTap={{ scale: 0.9 }}
        className="text-zinc-700 dark:text-zinc-500 transition-colors relative group cursor-pointer"
      >
        <Share2 className="w-5 h-5" />
        <span className="absolute left-full ml-4 top-1/2 -translate-y-1/2 text-[8px] uppercase tracking-widest text-[#0E7490] dark:text-[#27CCE0] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white/95 dark:bg-black/80 px-2 py-1 rounded backdrop-blur-sm border border-black/10 dark:border-[#27CCE0]/20 shadow-lg dark:shadow-none">
          Share
        </span>
      </motion.button>
      <div className="w-px h-20 bg-gradient-to-t from-transparent to-black/20 dark:to-white/10 mx-auto" />
    </div>
  );
}
