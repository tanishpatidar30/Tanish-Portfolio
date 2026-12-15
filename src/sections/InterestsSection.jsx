import { motion } from 'framer-motion';
import { Brain, Cpu, Eye, Layers, Sparkles, Terminal } from 'lucide-react';
import { EASE_PREMIUM, staggerContainer, staggerItem } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { TECHNICAL_INTERESTS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

const TOPIC_ICONS = [Brain, Sparkles, Cpu, Eye, Terminal, Layers];

export default function InterestsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="interests" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                index="07"
                eyebrow="Technical Exploration"
                title="Research & Technical Interests"
              />
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                className="-mt-8 text-base leading-relaxed text-slate-300"
              >
                {TECHNICAL_INTERESTS.description}
              </motion.p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7"
            >
              {TECHNICAL_INTERESTS.topics.map((topic, idx) => {
                const Icon = TOPIC_ICONS[idx % TOPIC_ICONS.length];
                return (
                  <motion.div
                    key={topic}
                    variants={staggerItem}
                    className="flex items-center gap-3.5 rounded-2xl border border-slate-800/80 bg-slate-900/55 px-4 py-4 transition-all duration-200 hover:border-blue-400/40 hover:bg-slate-900/80"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-display text-sm font-semibold text-slate-100 sm:text-base">
                      {topic}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
