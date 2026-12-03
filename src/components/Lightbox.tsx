import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, Play } from 'lucide-react';
import { Project } from '../types';

interface LightboxProps {
  project: Project | null;
  onClose: () => void;
}

export default function Lightbox({ project, onClose }: LightboxProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#27CCE0] hover:text-black transition-all duration-300 z-10"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </motion.button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-[min(90vw,50vh)] aspect-[9/16] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5">
              {project.type === 'video' ? (
                project.videoUrl?.endsWith('.mp4') || project.videoUrl?.startsWith('/') || project.videoUrl?.includes('.mp4') ? (
                  <video 
                    key={project.videoUrl}
                    src={project.videoUrl}
                    poster={project.imageUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    className="w-full h-full object-contain bg-black"
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe 
                    src={project.videoUrl?.replace('jumpshare.com/s/', 'jumpshare.com/embed/').replace('jumpshare.com/share/', 'jumpshare.com/embed/')}
                    className="w-full h-full border-0"
                    allowFullScreen
                    allow="autoplay; encrypted-media"
                    title={project.title}
                  />
                )
              ) : (
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
            
            <div className="mt-6 text-center">
              <span className="text-[#27CCE0] text-[10px] uppercase tracking-[0.4em] mb-1 block">{project.category}</span>
              <h3 className="text-xl md:text-3xl font-bold text-white tracking-tighter">{project.title}</h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
