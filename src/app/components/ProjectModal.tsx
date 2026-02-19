import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  id: string | number;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ProjectModal({ project, isOpen, onClose, onNext, onPrev }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full bg-[var(--site-bg)] rounded-3xl overflow-hidden border border-[var(--site-primary)]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[var(--site-primary)]/20 backdrop-blur-sm md:hover:bg-[var(--site-primary)]/40 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={onPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[var(--site-primary)]/20 backdrop-blur-sm md:hover:bg-[var(--site-primary)]/40 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={onNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[var(--site-primary)]/20 backdrop-blur-sm md:hover:bg-[var(--site-primary)]/40 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-square bg-[var(--site-primary)]/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="inline-block text-sm px-4 py-2 bg-[var(--site-primary)]/20 rounded-full text-[var(--site-primary-accent)] mb-4 w-fit">
                    {project.category}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                    {project.title}
                  </h2>
                  <p className="text-[var(--site-text-muted)] text-lg mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-[var(--site-text-muted)] mb-2">Outils utilisés</div>
                      <div className="flex flex-wrap gap-2">
                        {["Photoshop", "Illustrator", "After Effects"].map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1 bg-[var(--site-primary)]/20 rounded-lg text-sm"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

