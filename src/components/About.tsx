import { motion } from 'motion/react';
import { contactInfo } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 shadow-xl dark:shadow-none group max-w-md mx-auto lg:max-w-none">
              <img
                src="https://i.ibb.co/fYYLBngw/my-pic.jpg"
                alt="Portrait of Raphael Adamu, AI Content Creator and Digital Creative Specialist"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Bio Content Column */}
          <div className="lg:col-span-7 text-left">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              About Me
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-black dark:text-white mb-8 leading-[0.98]"
            >
              CREATIVE THINKING <br />
              <span className="text-zinc-500 dark:text-zinc-600">&amp; DIGITAL</span> EXECUTION
            </motion.h2>

            <div className="space-y-5 text-zinc-700 dark:text-zinc-300 text-base md:text-lg font-normal dark:font-light leading-relaxed max-w-2xl">
              <p>
                I&apos;m Raphael Adamu, a creative digital professional specialising in AI-powered content creation, graphic design, video editing and digital marketing.
              </p>
              <p>
                I combine creativity with modern digital tools to develop engaging visual content, promotional videos, brand identities and digital experiences that help businesses communicate effectively and connect with their audiences.
              </p>
              <p>
                I&apos;m adaptable, detail-oriented and passionate about using technology and creative thinking to solve problems. I&apos;m open to remote opportunities where I can contribute my skills, collaborate with teams and continue growing professionally.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-black/10 dark:border-white/10">
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">Location</p>
                <p className="text-base font-bold text-black dark:text-white mt-1">{contactInfo.location}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">Work Mode</p>
                <p className="text-base font-bold text-black dark:text-white mt-1">Remote (Full &amp; Part-Time)</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">Availability</p>
                <p className="text-base font-bold text-[#0E7490] dark:text-[#27CCE0] mt-1">Immediate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
