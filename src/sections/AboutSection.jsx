import { motion } from 'framer-motion';
import { Code2, Compass, Cpu, GraduationCap } from 'lucide-react';
import { EASE_PREMIUM, staggerContainer, staggerItem } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Academic Path',
    value: 'B.Tech CSE at IIST, Indore (2028)',
  },
  {
    icon: Code2,
    label: 'Engineering Focus',
    value: 'Software Development & Full-Stack Apps',
  },
  {
    icon: Cpu,
    label: 'Intelligent Systems',
    value: 'Machine Learning & Applied AI',
  },
  {
    icon: Compass,
    label: 'Mindset',
    value: 'Innovation Challenges & Collaborative Builds',
  },
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Introduction"
          title="About Me"
          subtitle="Combining computer science fundamentals with practical software engineering to build thoughtful solutions."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className={`leading-relaxed ${
                  index === 0
                    ? 'font-display text-xl font-medium text-slate-100 sm:text-2xl'
                    : 'text-base text-slate-300/90 sm:text-lg'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Introduction Card */}
          <motion.div
            variants={staggerContainer}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-blue-500/15 blur-2xl"
            />
            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-300">
                    Developer Profile
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold text-white">
                    {PROFILE.name}
                  </p>
                </div>
                <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200">
                  Indore, IN
                </span>
              </div>

              <div className="space-y-4">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      variants={staggerItem}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-800/70 bg-slate-900/45 p-3.5 transition-colors hover:border-blue-400/30"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-100">{item.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
