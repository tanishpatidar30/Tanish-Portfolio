import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EASE_PREMIUM } from '../animations/variants';
import MagneticButton from '../components/MagneticButton';
import TPAvatar from '../components/TPAvatar';
import { PROFILE } from '../data/portfolioData';
import { useIsMobile, useReducedMotion } from '../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);

  useEffect(() => {
    if (prefersReducedMotion || isMobile || !sectionRef.current || !visualRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(visualRef.current, {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, isMobile]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || isMobile || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: nx * 14, y: ny * 14 });
  };

  const handlePointerLeave = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-200 backdrop-blur-md sm:rounded-full"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-400" />
              <span>{PROFILE.heroSubtitle}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_PREMIUM }}
              className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient-accent inline-block">Tanish Patidar.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_PREMIUM }}
              className="font-display mt-5 text-xl font-medium tracking-tight text-slate-200 sm:text-2xl"
            >
              Building Intelligent Solutions. Turning Ideas Into Reality.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EASE_PREMIUM }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.6)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_36px_-6px_rgba(139,92,246,0.55)]"
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </MagneticButton>

              {PROFILE.resumeAvailable ? (
                <MagneticButton>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Tanish_Patidar_Resume.pdf"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-blue-400/35 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-blue-400/70 hover:bg-slate-800/80"
                  >
                    <Download className="h-4 w-4 text-blue-400" />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Resume PDF will become active once uploaded to public/documents/"
                  className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl border border-slate-700/60 bg-slate-900/45 px-5 py-3.5 text-sm font-medium text-slate-400 backdrop-blur-md"
                >
                  <Download className="h-4 w-4 text-slate-500" />
                  <span>Resume (Coming Soon)</span>
                </button>
              )}
            </motion.div>

            {/* Social / Quick Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tanish Patidar LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/65 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.22)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              {PROFILE.github && (
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tanish Patidar GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/65 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.22)]"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email to Tanish Patidar"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/65 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.22)]"
              >
                <Mail className="h-5 w-5" />
              </a>

              <span className="hidden h-5 w-px bg-slate-800 sm:inline-block" />

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Right Visual Composition */}
          <div ref={visualRef} className="lg:col-span-5 xl:col-span-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_PREMIUM }}
              style={{
                transform:
                  prefersReducedMotion || isMobile
                    ? undefined
                    : `perspective(1000px) rotateY(${mouseTilt.x * 0.45}deg) rotateX(${
                        -mouseTilt.y * 0.45
                      }deg)`,
                transition: 'transform 0.22s ease-out',
              }}
              className="glass-panel relative mx-auto max-w-sm rounded-3xl p-7 sm:p-8"
            >
              {/* Subtle Corner Geometric Accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 h-20 w-20 rounded-2xl border border-blue-400/20 bg-blue-500/5 backdrop-blur-sm"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-4 h-16 w-16 rounded-full border border-violet-400/20 bg-violet-500/5 backdrop-blur-sm"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <TPAvatar size="lg" />

                <div className="mt-6 space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-300">
                    B.Tech CSE &bull; Class of 2028
                  </p>
                  <h2 className="font-display text-xl font-bold text-white">{PROFILE.name}</h2>
                  <p className="text-sm text-slate-400">
                    Indore Institute of Science and Technology
                  </p>
                </div>

                {/* Clean Focus Tags */}
                <div className="mt-6 flex w-full flex-wrap justify-center gap-2 border-t border-slate-800/80 pt-5">
                  {['Software Engineering', 'Machine Learning', 'Full Stack'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About Me section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-slate-500 transition hover:text-blue-300"
          >
            <span>Explore</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
