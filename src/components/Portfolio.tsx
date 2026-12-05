import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects, projectCategories } from '../data';
import { ArrowUpRight, Play, Sparkles, Globe } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import ProjectDetailModal from './ProjectDetailModal';

type CategoryFilter = 'All' | ProjectCategory;

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const getCategoryCount = (cat: CategoryFilter) => {
    if (cat === 'All') return projects.length;
    return projects.filter((p) => p.category === cat).length;
  };

  return (
    <section
      id="work"
      className="py-24 md:py-32 bg-zinc-50/70 dark:bg-[#080808] border-y border-black/5 dark:border-white/5 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-12 md:mb-14">
          <div className="max-w-2xl mb-8">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#0E7490] dark:text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-4 font-semibold"
            >
              Portfolio &amp; Case Studies
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-bold tracking-tighter text-black dark:text-white"
            >
              SELECTED <span className="text-zinc-500 dark:text-zinc-600">WORK</span>
            </motion.h2>
            <p className="mt-4 text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-xl font-normal dark:font-light leading-relaxed">
              Browse client projects and personal concept work across AI visuals, graphic design, brand identity, video editing, UGC ads, and web design.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#27CCE0] text-black shadow-md shadow-[#27CCE0]/20 font-bold'
                      : 'bg-white dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/10'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-black/80 font-bold' : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visually Prominent Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isVideo = project.type === 'video';
              const isExternal = Boolean(project.externalUrl);

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="group rounded-2xl bg-white dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 overflow-hidden flex flex-col hover:border-[#0891B2]/50 dark:hover:border-[#27CCE0]/40 transition-colors duration-300 shadow-sm dark:shadow-none"
                >
                  {/* Large Prominent Media Preview */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-[4/3] overflow-hidden bg-zinc-950 cursor-pointer"
                  >
                    {isExternal && !project.imageUrl ? (
                      <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-950 text-white">
                        <div className="flex items-center justify-between pb-3 border-b border-white/10">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-zinc-700" />
                            <span className="w-2 h-2 rounded-full bg-zinc-700" />
                            <span className="w-2 h-2 rounded-full bg-zinc-700" />
                          </div>
                          <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[180px]">
                            deaccrue-homes.blissshanie.chatgpt.site
                          </span>
                        </div>

                        <div className="my-auto py-3">
                          <p className="text-[10px] uppercase tracking-[0.25em] text-[#27CCE0] font-semibold mb-1.5">
                            Web Design · Client Project
                          </p>
                          <h4 className="text-2xl font-bold tracking-tight text-white">
                            DEACCRUE HOMES
                          </h4>
                          <p className="text-xs text-zinc-400 mt-2 line-clamp-2">
                            Live real estate showcase website &amp; accommodation promotional visuals.
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-300">
                          <span className="flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5 text-[#27CCE0]" />
                            Live Showcase Site
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#27CCE0]" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} — ${project.category} preview`}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-65 group-hover:opacity-45 transition-opacity duration-300" />

                        {isVideo && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-[#27CCE0] text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                              <Play className="w-6 h-6 fill-black ml-0.5" />
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Card Content Body - Unboxed Metadata & Prominent Buttons */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 mb-2">
                      <span className="text-[#0E7490] dark:text-[#27CCE0] font-semibold">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{project.projectKind}</span>
                    </div>

                    <h3 className="text-xl font-bold text-black dark:text-white tracking-tight mb-2 group-hover:text-[#0891B2] dark:group-hover:text-[#27CCE0] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-zinc-700 dark:text-zinc-300 font-normal dark:font-light leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black text-[11px] uppercase tracking-[0.16em] font-bold hover:bg-[#27CCE0] hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {isVideo ? (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>WATCH VIDEO</span>
                          </>
                        ) : (
                          <>
                            <span>VIEW PROJECT</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      {isExternal && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-black/15 dark:border-white/15 text-black dark:text-white text-[11px] uppercase tracking-[0.14em] font-bold hover:border-[#0891B2] dark:hover:border-[#27CCE0] hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors whitespace-nowrap"
                          aria-label={`Visit live website for ${project.title}`}
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>LIVE SITE</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-zinc-900/20 rounded-3xl border border-dashed border-black/10 dark:border-white/10 mt-6">
            <Sparkles className="w-8 h-8 text-[#0E7490] dark:text-[#27CCE0] mx-auto mb-3" />
            <p className="text-base text-black dark:text-white font-medium">No projects in this category yet</p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-4 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#27CCE0] text-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              View All Projects
            </button>
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        allProjects={projects}
      />
    </section>
  );
}
