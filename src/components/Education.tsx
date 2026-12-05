import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { educationInfo } from '../data';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-24 bg-zinc-50/70 dark:bg-[#080808] border-y border-black/5 dark:border-white/5 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Academic Background
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tighter text-black dark:text-white"
            >
              EDUCATION
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 p-8 rounded-3xl bg-white dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#0891B2]/10 dark:bg-[#27CCE0]/10 text-[#0E7490] dark:text-[#27CCE0] flex items-center justify-center shrink-0 mt-0.5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white tracking-tight">
                  {educationInfo.degree}
                </h3>
                <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 mt-1.5 font-normal dark:font-light">
                  {educationInfo.institution}
                </p>
              </div>
            </div>

            <div className="sm:text-right shrink-0 pl-15 sm:pl-0">
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                Graduation Year
              </p>
              <p className="text-xl font-bold text-[#0E7490] dark:text-[#27CCE0] font-display tabular-nums mt-0.5">
                {educationInfo.graduationYear}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
