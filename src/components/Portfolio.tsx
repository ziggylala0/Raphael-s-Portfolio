import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { ArrowUpRight, Play, Sparkles, Globe } from 'lucide-react';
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
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 gap-8">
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

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group relative cursor-pointer flex flex-col"
                onClick={() => {
                  if (project.externalUrl) {
                    window.open(project.externalUrl, '_blank', 'noopener,noreferrer');
                  } else {
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-sm dark:shadow-none">
                  {project.externalUrl && !project.imageUrl ? (
                    <div className="w-full h-full flex flex-col justify-between p-5 bg-zinc-50 dark:bg-zinc-950 text-left">
                      {/* Clean Browser Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        </div>
                        <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400 truncate max-w-[140px]">
                          deaccrue-homes
                        </span>
                      </div>

                      {/* Real Architectural Card Layout */}
                      <div className="my-auto py-4">
                        <p className="text-[9px] uppercase tracking-[0.28em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-2">
                          Live Website
                        </p>
                        <h4 className="text-2xl font-bold tracking-tight text-black dark:text-white leading-tight mb-3">
                          DEACCRUE<br />HOMES
                        </h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          Real estate platform built for property listings and direct buyer inquiries.
                        </p>
                      </div>

                      {/* Bottom Link Bar */}
                      <div className="pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[10px] uppercase tracking-widest font-semibold text-black dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-[#27CCE0] transition-colors">
                        <span className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          Visit Site
                        </span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          {project.type === 'video' ? (
                            <Play className="w-5 h-5 fill-black ml-0.5" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5" />
                          )}
                        </div>
                      </div>
                      {project.type === 'video' && (
                        <div className="absolute bottom-3 right-3">
                          <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm text-[9px] uppercase tracking-wider text-white flex items-center gap-1.5 font-semibold">
                            <Play className="w-2.5 h-2.5 fill-white text-white" />
                            <span>Reel</span>
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>
                
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#0E7490] dark:text-[#27CCE0] font-semibold">
                      {project.category}
                    </span>
                    {project.externalUrl && (
                      <span className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
                        Live Link
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/20 rounded-3xl border border-dashed border-black/10 dark:border-white/10">
            <Sparkles className="w-8 h-8 text-[#27CCE0] mx-auto mb-3" />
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
