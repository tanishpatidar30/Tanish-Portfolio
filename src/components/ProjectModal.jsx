import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Info, Layers, X } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';
import { useReducedMotion } from '../hooks/useMediaPreferences';

export default function ProjectModal({ project, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-blue-400/25 shadow-2xl"
          >
            {/* Header Artwork */}
            <div className="relative h-48 w-full border-b border-slate-800 sm:h-56">
              <ProjectArtwork type={project.visualType} title={project.title} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-slate-200 backdrop-blur-md transition hover:border-blue-400/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-3 left-4 z-20 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue-400/35 bg-slate-950/85 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-blue-300 backdrop-blur-md">
                  Project {project.number} &bull; {project.category}
                </span>
                {project.statusLabel && (
                  <span className="rounded-full border border-violet-400/35 bg-violet-950/80 px-3 py-1 font-mono text-[11px] text-violet-200 backdrop-blur-md">
                    {project.statusLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  {project.shortDescription}
                </p>
              </div>

              {project.architectureNote && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-500/10 p-4 text-sm text-amber-100/95">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p className="leading-relaxed">{project.architectureNote}</p>
                </div>
              )}

              {/* Key Features */}
              <div>
                <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-blue-300">
                  Key Capabilities &amp; Features
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-800/90 bg-slate-900/50 px-3.5 py-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Stack */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-300">
                  <Layers className="h-3.5 w-3.5" />
                  {project.techStackLabel || 'Technology Stack'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 font-mono text-xs text-blue-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Secondary / Proposed Stack if present (e.g., Accountrix AWS Architecture) */}
              {project.secondaryStack && (
                <div>
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
                    {project.secondaryStackLabel}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.secondaryStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified Links Only */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:border-blue-400/60"
                    >
                      <Github className="h-4 w-4" />
                      Source Repository
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                  {!project.githubUrl && !project.demoUrl && (
                    <p className="text-xs text-slate-400">
                      Repository &amp; live links will be published once verified public URLs are available.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
