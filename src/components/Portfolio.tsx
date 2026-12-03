import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { ArrowUpRight, Play, Sparkles, Globe, Image as ImageIcon } from 'lucide-react';
import { Project } from '../types';
import Lightbox from './Lightbox';

const categories = ['All', 'AI Art', 'Web Design', 'Branding', 'Motion Design'] as const;
type Category = typeof categories[number];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const getCategoryCount = (cat: Category) => {
    if (cat === 'All') return projects.length;
    return projects.filter(p => p.category === cat).length;
  };

  return (
    <section id="work" className="py-24 md:py-32 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-14 gap-8">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Selected Work
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-bold tracking-tighter text-black dark:text-white"
            >
              RECENT <span className="text-zinc-500 dark:text-zinc-600">PROJECTS</span>
            </motion.h2>
            <p className="mt-4 text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-xl font-normal dark:font-light">
              Select a category or click any project button below to view the design, play the video reel, or open the live website.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#27CCE0] text-black shadow-lg shadow-[#27CCE0]/20 font-bold scale-105'
                      : 'bg-zinc-100 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/5'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/20 text-black font-bold' : 'bg-black/10 dark:bg-white/10 text-zinc-700 dark:text-zinc-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Monochrome & Cyan Project Showcase */}
        <motion.div layout className="border-t border-black/10 dark:border-white/10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isExternal = Boolean(project.externalUrl);
              const isVideo = project.type === 'video';

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group border-b border-black/10 dark:border-white/10 py-7 md:py-8 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl hover:bg-zinc-100/80 dark:hover:bg-zinc-900/40 transition-colors duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-5 md:gap-8 min-w-0 flex-1">
                    <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-600 pt-1.5 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[#0E7490] dark:text-[#27CCE0] font-semibold">
                          {project.category}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium">
                          {isExternal ? (
                            <>
                              <Globe className="w-3 h-3" />
                              Live Website
                            </>
                          ) : isVideo ? (
                            <>
                              <Play className="w-3 h-3" />
                              Video Reel
                            </>
                          ) : (
                            <>
                              <ImageIcon className="w-3 h-3" />
                              Visual Design
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors tracking-tight">
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed max-w-2xl">
                          {project.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pl-9 md:pl-0 shrink-0">
                    {isExternal ? (
                      <motion.a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 shadow-sm"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.a>
                    ) : (
                      <motion.button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#27CCE0] hover:text-black transition-all duration-300 shadow-sm cursor-pointer"
                      >
                        <span>{isVideo ? 'Play Video' : 'View Work'}</span>
                        {isVideo ? (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/20 rounded-3xl border border-dashed border-black/10 dark:border-white/10 mt-6">
            <Sparkles className="w-8 h-8 text-[#0E7490] dark:text-[#27CCE0] mx-auto mb-3" />
            <p className="text-base text-black dark:text-white font-medium">No projects in this category yet</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-4 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#27CCE0] text-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              View All Projects
            </button>
          </div>
        )}
      </div>

      <Lightbox 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
