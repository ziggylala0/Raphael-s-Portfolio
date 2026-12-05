import { motion } from 'motion/react';
import {
  Sparkles,
  Video,
  Palette,
  Scissors,
  Smartphone,
  Layers,
  Share2,
  Layout,
  Compass,
  Megaphone,
} from 'lucide-react';
import { skills } from '../data';
import { SkillItem } from '../types';

const iconMap: Record<SkillItem['iconName'], typeof Sparkles> = {
  sparkles: Sparkles,
  video: Video,
  palette: Palette,
  scissors: Scissors,
  smartphone: Smartphone,
  layers: Layers,
  share: Share2,
  layout: Layout,
  compass: Compass,
  megaphone: Megaphone,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-zinc-50/70 dark:bg-[#080808] border-y border-black/5 dark:border-white/5 relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Core Capabilities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white"
            >
              WHAT I <span className="text-zinc-500 dark:text-zinc-600">DO</span>
            </motion.h2>
          </div>

          <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-xl font-normal dark:font-light leading-relaxed">
            An integrated skillset spanning AI-powered media production, visual design, video editing, and digital marketing built for modern creative teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.iconName];
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="group p-6 md:p-7 rounded-2xl bg-white dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 hover:border-[#0891B2]/50 dark:hover:border-[#27CCE0]/40 transition-all duration-300 flex items-start gap-5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors tracking-tight">
                    {skill.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
