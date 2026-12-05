import { motion } from 'motion/react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { experienceList } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Work History
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-6xl font-bold tracking-tighter text-black dark:text-white"
            >
              EXPERIENCE
            </motion.h2>
            <p className="mt-4 text-sm md:text-base text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed">
              Practical experience delivering brand visuals, promotional video ads, and digital community content from brief to final handoff.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {experienceList.map((item) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 md:p-10 rounded-3xl bg-zinc-50 dark:bg-zinc-900/35 border border-black/10 dark:border-white/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-medium">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold shrink-0">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-3 text-sm md:text-base text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0E7490] dark:text-[#27CCE0] shrink-0 mt-1" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
