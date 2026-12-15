import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import ProjectArtwork from '../components/ProjectArtwork';
import ProjectModal from '../components/ProjectModal';
import SectionHeader from '../components/SectionHeader';
import { PROJECTS } from '../data/portfolioData';
import { useIsMobile, useReducedMotion } from '../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, spanClass, onSelect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const disableTilt = prefersReducedMotion || isMobile;

  const handleMove = (e) => {
    if (disableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6, hovered: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: disableTilt
          ? undefined
          : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
              tilt.hovered ? -5 : 0
            }px)`,
        transition: tilt.hovered
          ? 'transform 0.14s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`project-card glass-panel group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 hover:border-blue-400/45 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.3)] ${spanClass}`}
    >
      {/* Visual Artwork */}
      <div className="relative h-48 w-full overflow-hidden border-b border-slate-800/80 sm:h-52">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <ProjectArtwork type={project.visualType} title={project.title} />
        </div>

        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-300 backdrop-blur-md">
            {project.number}
          </span>
          <span className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-blue-200 sm:text-2xl">
            {project.title}
          </h3>
        </div>

        {project.statusLabel && (
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-violet-300/90">
            {project.statusLabel}
          </p>
        )}

        <p className="text-sm leading-relaxed text-slate-300/90">{project.shortDescription}</p>

        {/* Highlights Preview */}
        <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Preview */}
        <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-100"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-1 font-mono text-[11px] text-slate-400">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800/80 pt-5 mt-6">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/12 px-4 py-2 text-xs font-semibold text-blue-100 transition-all duration-200 hover:border-blue-400/70 hover:bg-blue-500/25 hover:text-white"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Engineering Showcase"
          title="Selected Projects"
          subtitle="Turning ideas into practical technology solutions."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6"
        >
          {PROJECTS.map((project, idx) => {
            const spanClass =
              idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                ? 'md:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';
            return (
              <ProjectCard
                key={project.id}
                project={project}
                spanClass={spanClass}
                onSelect={setSelectedProject}
              />
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
