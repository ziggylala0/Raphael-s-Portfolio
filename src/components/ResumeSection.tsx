import { motion } from 'motion/react';
import { Download, ArrowRight } from 'lucide-react';
import { contactInfo } from '../data';

export default function ResumeSection() {
  return (
    <section id="resume" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-12 md:p-16 rounded-3xl bg-zinc-100 dark:bg-zinc-900/45 border border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
        >
          <div className="max-w-2xl">
            <p className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold">
              Curriculum Vitae
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-black dark:text-white leading-[1.05] text-balance">
              LET&apos;S TALK ABOUT MY NEXT OPPORTUNITY
            </h2>
            <p className="mt-5 text-base md:text-lg text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed">
              I&apos;m open to remote opportunities where I can contribute my creative, technical and digital skills while collaborating with forward-thinking teams.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <a
              href={contactInfo.cvUrl}
              download="Adamu_Raphael_Terdoo_Professional_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#27CCE0] text-black text-xs uppercase tracking-[0.18em] font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 whitespace-nowrap shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD MY CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white text-xs uppercase tracking-[0.18em] font-bold hover:border-[#0891B2] dark:hover:border-[#27CCE0] hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-all duration-300 whitespace-nowrap"
            >
              <span>CONTACT ME</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
