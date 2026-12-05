import { Twitter, Instagram, Youtube, Music2, Share2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { contactInfo, socialLinks } from '../data';

const iconByName: Record<string, typeof Twitter> = {
  X: Twitter,
  Instagram,
  YouTube: Youtube,
  TikTok: Music2,
};

export default function Footer() {
  const { showToast } = useToast();

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: 'Raphael Adamu | AI Content Creator & Digital Creative Specialist',
          text: 'Check out Raphael Adamu’s professional portfolio!',
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Portfolio link copied to clipboard!', 'success');
    }
  };

  return (
    <footer className="py-16 md:py-20 bg-zinc-50 dark:bg-[#050505] border-t border-black/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 pb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="text-xl font-black tracking-tight text-black dark:text-white font-display">
              RAPHAEL <span className="text-[#0891B2] dark:text-[#27CCE0]">ADAMU</span>
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-600 dark:text-zinc-400 font-semibold mt-1.5">
              AI CONTENT CREATOR | DIGITAL CREATIVE SPECIALIST
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors"
              >
                {contactInfo.email}
              </a>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                ·
              </span>
              <a
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors"
              >
                {contactInfo.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = iconByName[social.name] || Twitter;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-11 h-11 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#0E7490] dark:hover:text-[#27CCE0] hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share portfolio"
              title="Share portfolio"
              className="w-11 h-11 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-[#0E7490] dark:hover:text-[#27CCE0] hover:border-[#0891B2] dark:hover:border-[#27CCE0] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <p>© 2026 Raphael Adamu. All rights reserved.</p>
          <p>Available for international remote opportunities · Full-time &amp; Part-time</p>
        </div>
      </div>
    </footer>
  );
}
