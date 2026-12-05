import { motion } from 'motion/react';
import { tools } from '../data';
import { ToolItem } from '../types';

function ToolLogo({ id }: { id: ToolItem['id'] }) {
  switch (id) {
    case 'canva':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#00C4CC]/15 stroke-[#00C4CC]" strokeWidth="1.75" />
          <path
            d="M20.2 12.1C19.3 11.2 18 10.7 16.5 10.7C13.2 10.7 10.8 13.2 10.8 16.4C10.8 19.6 13.1 21.8 16.4 21.8C18.2 21.8 19.7 21 20.6 19.8"
            stroke="#00C4CC"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'capcut':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="5" className="stroke-current" strokeWidth="1.8" />
          <path d="M9 11L23 21M23 11L9 21" className="stroke-current" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="9.5" cy="11" r="1.5" className="fill-current" />
          <circle cx="9.5" cy="21" r="1.5" className="fill-current" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" className="stroke-[#10A37F]" strokeWidth="1.6" />
          <path
            d="M16 8.5L22.5 12.2V19.8L16 23.5L9.5 19.8V12.2L16 8.5Z"
            stroke="#10A37F"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.3" fill="#10A37F" />
        </svg>
      );
    case 'heygen':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="7" className="fill-[#6366F1]/15 stroke-[#6366F1]" strokeWidth="1.75" />
          <path d="M11 10.5V21.5M21 10.5V21.5M11 16H21" stroke="#6366F1" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'higgsfield':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" className="stroke-[#0891B2] dark:stroke-[#27CCE0]" strokeWidth="1.75" />
          <path
            d="M10 20C11.5 13 15 10.5 19.5 12C21.5 12.7 22.5 14.5 22 17C21.5 19.5 19 21.5 16 21.5C13.5 21.5 11.8 20.4 10 20Z"
            className="stroke-[#0891B2] dark:stroke-[#27CCE0]"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="16" r="1.8" className="fill-[#0891B2] dark:fill-[#27CCE0]" />
        </svg>
      );
    case 'invideo':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <rect x="3.5" y="6" width="25" height="20" rx="5" className="fill-[#0EA5E9]/15 stroke-[#0EA5E9]" strokeWidth="1.75" />
          <path d="M13.5 12L21 16L13.5 20V12Z" fill="#0EA5E9" />
        </svg>
      );
    case 'ai-visuals':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <path
            d="M16 4L18.8 13.2L28 16L18.8 18.8L16 28L13.2 18.8L4 16L13.2 13.2L16 4Z"
            className="stroke-[#0891B2] dark:stroke-[#27CCE0]"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'digital-platforms':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" className="stroke-current" strokeWidth="1.7" />
          <ellipse cx="16" cy="16" rx="5" ry="11.5" className="stroke-current" strokeWidth="1.5" />
          <path d="M5 16H27" className="stroke-current" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function Tools() {
  return (
    <section id="tools" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Creative Stack
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white"
            >
              TOOLS I <span className="text-zinc-500 dark:text-zinc-600">WORK WITH</span>
            </motion.h2>
          </div>

          <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-xl font-normal dark:font-light leading-relaxed">
            Software and AI creative tools I use in my daily workflow to take projects from concept and scripting to finished design and video output.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/35 border border-black/10 dark:border-white/10 hover:border-[#0891B2]/45 dark:hover:border-[#27CCE0]/40 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-black border border-black/10 dark:border-white/10 flex items-center justify-center shrink-0 text-black dark:text-white">
                  <ToolLogo id={tool.id} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-black dark:text-white tracking-tight truncate">
                    {tool.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#0E7490] dark:text-[#27CCE0] font-semibold mt-0.5 truncate">
                    {tool.role}
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
