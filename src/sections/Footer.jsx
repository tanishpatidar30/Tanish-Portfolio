import { Github, Linkedin, Mail } from 'lucide-react';
import TPAvatar from '../components/TPAvatar';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-gradient-to-b from-transparent to-[#03050e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <TPAvatar size="sm" />
          <div>
            <p className="font-display text-sm font-bold tracking-wide text-white">
              {PROFILE.name}
            </p>
            <p className="text-xs text-slate-400">Copyright &copy; 2026 {PROFILE.name}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          {PROFILE.github && (
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-300"
            >
              <Github className="h-4 w-4" />
            </a>
          )}

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
