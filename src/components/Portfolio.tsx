import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { ArrowUpRight, Play, Sparkles } from 'lucide-react';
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
              Proven Results &amp; Craft
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-bold tracking-tighter text-black dark:text-white"
            >
              FEATURED <span className="text-zinc-500 dark:text-zinc-600">WORK</span>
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

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group relative cursor-pointer"
                onClick={() => {
                  if (project.externalUrl) {
                    window.open(project.externalUrl, '_blank', 'noopener,noreferrer');
                  } else {
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 shadow-xl dark:shadow-none">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-${1600000000000 + parseInt(project.id)}?q=80&w=2564&auto=format&fit=crop`;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#27CCE0] flex items-center justify-center text-black shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {project.type === 'video' ? (
                        <Play className="w-6 h-6 fill-black" />
                      ) : (
                        <ArrowUpRight className="w-6 h-6" />
                      )}
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] uppercase tracking-widest text-[#27CCE0] border border-[#27CCE0]/20 font-medium">
                      {project.category}
                    </span>
                  </div>
                  {project.type === 'video' && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[9px] uppercase tracking-wider text-white border border-white/20 flex items-center gap-1.5 font-semibold">
                        <Play className="w-2.5 h-2.5 fill-[#27CCE0] text-[#27CCE0]" />
                        <span>Video</span>
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="mt-5">
                  <h3 className="text-xl font-bold text-black dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors tracking-tight">{project.title}</h3>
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
