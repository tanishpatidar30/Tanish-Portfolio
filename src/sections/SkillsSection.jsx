import { motion } from 'framer-motion';
import { Code, Cpu, Globe } from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

const CATEGORY_ICONS = {
  languages: Code,
  'core-cs': Cpu,
  'web-dev': Globe,
};

const ACCENT_STYLES = {
  blue: {
    iconBox: 'border-blue-400/30 bg-blue-500/12 text-blue-300',
    badge:
      'border-blue-400/20 bg-blue-500/10 text-blue-100 hover:border-blue-400/55 hover:bg-blue-500/20',
    glow: 'hover:border-blue-400/40',
  },
  violet: {
    iconBox: 'border-violet-400/30 bg-violet-500/12 text-violet-300',
    badge:
      'border-violet-400/20 bg-violet-500/10 text-violet-100 hover:border-violet-400/55 hover:bg-violet-500/20',
    glow: 'hover:border-violet-400/40',
  },
  cyan: {
    iconBox: 'border-cyan-400/30 bg-cyan-500/12 text-cyan-300',
    badge:
      'border-cyan-400/20 bg-cyan-500/10 text-cyan-100 hover:border-cyan-400/55 hover:bg-cyan-500/20',
    glow: 'hover:border-cyan-400/40',
  },
};

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Capabilities & Foundations"
          title="Technical Skills"
          subtitle="Core programming languages, computer science foundations, and web engineering stack."
        />

        <motion.div
          variants={staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            const styles = ACCENT_STYLES[category.accent] || ACCENT_STYLES.blue;

            return (
              <motion.div
                key={category.id}
                variants={staggerItem}
                className={`glass-panel flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${styles.glow}`}
              >
                <div className="mb-5 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${styles.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
