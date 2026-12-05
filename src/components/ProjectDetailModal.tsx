import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Globe, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export default function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0B0B0C] border border-black/10 dark:border-white/10 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 dark:bg-[#0B0B0C]/95 backdrop-blur-md border-b border-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-[#0E7490] dark:text-[#27CCE0] uppercase tracking-wider">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {project.projectKind}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 flex items-center justify-center text-black dark:text-white hover:bg-[#27CCE0] hover:text-black transition-colors cursor-pointer shrink-0"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 md:p-10 space-y-10">
              {/* Header + Media Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Media Preview */}
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden bg-black border border-black/10 dark:border-white/10 aspect-[4/5] max-h-[540px] w-full flex items-center justify-center">
                    {project.type === 'video' && project.videoUrl ? (
                      <video
                        key={project.videoUrl}
                        src={project.videoUrl}
                        poster={project.imageUrl}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain bg-black"
                      >
                        Your browser does not support the video tag.
                      </video>
                    ) : project.externalUrl && !project.imageUrl ? (
                      <div className="w-full h-full flex flex-col justify-between p-8 bg-zinc-950 text-white">
                        <div className="flex items-center justify-between pb-4 border-b border-white/10">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                          </div>
                          <span className="text-xs font-mono text-zinc-400 truncate max-w-[220px]">
                            deaccrue-homes.blissshanie.chatgpt.site
                          </span>
                        </div>
                        <div className="my-auto py-8">
                          <p className="text-xs uppercase tracking-[0.28em] text-[#27CCE0] font-semibold mb-3">
                            Live Web Showcase
                          </p>
                          <h4 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                            DEACCRUE HOMES
                          </h4>
                          <p className="text-sm text-zinc-300 leading-relaxed max-w-sm">
                            {project.overview}
                          </p>
                        </div>
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#27CCE0] text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
                        >
                          <Globe className="w-4 h-4" />
                          <span>Open Live Website</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    ) : (
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} — ${project.category} by Raphael Adamu`}
                        className="w-full h-full object-contain bg-zinc-950"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                </div>

                {/* Case Study Details */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h3
                      id="project-detail-title"
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-black dark:text-white"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {project.overview}
                    </p>
                  </div>

                  {project.externalUrl && (
                    <div>
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#27CCE0] text-black text-xs uppercase tracking-[0.18em] font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Visit Live Website</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  <div className="space-y-5 pt-4 border-t border-black/10 dark:border-white/10">
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-1.5">
                        Project Objective
                      </h4>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {project.objective}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-1.5">
                        My Role &amp; Contribution
                      </h4>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {project.role}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-2">
                        Creative Process
                      </h4>
                      <ol className="space-y-2">
                        {project.process.map((step, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                          >
                            <span className="text-xs font-mono font-bold text-[#0E7490] dark:text-[#27CCE0] pt-0.5 shrink-0">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                      <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-2">
                          Tools Used
                        </h4>
                        <ul className="space-y-1.5">
                          {project.tools.map((tool) => (
                            <li
                              key={tool}
                              className="text-sm font-medium text-black dark:text-white flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0891B2] dark:bg-[#27CCE0]" />
                              <span>{tool}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-[#0E7490] dark:text-[#27CCE0] font-semibold mb-2">
                          Final Deliverables
                        </h4>
                        <ul className="space-y-1.5">
                          {project.deliverables.map((item) => (
                            <li
                              key={item}
                              className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0E7490] dark:text-[#27CCE0] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prev / Next Navigation Footer */}
              <div className="flex items-center justify-between gap-4 pt-6 border-t border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="truncate max-w-[140px] sm:max-w-xs">{prevProject.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#0E7490] dark:hover:text-[#27CCE0] transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[140px] sm:max-w-xs">{nextProject.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
