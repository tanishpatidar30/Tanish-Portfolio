import { motion } from 'framer-motion';
import { Flag, Medal, Rocket, Trophy } from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

const ICONS = [Trophy, Flag, Rocket, Medal];

export default function AchievementsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Recognition & Campus Impact"
          title="Achievements & Leadership"
          subtitle="Milestones across innovation competitions, student leadership, and sports tournament operations."
        />

        <motion.div
          variants={staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={item.title}
                variants={staggerItem}
                className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/12 to-violet-500/12 blur-2xl transition-opacity group-hover:opacity-100"
                />

                <div className="relative z-10 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/12 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                      {item.type}
                    </span>
                    <h3 className="font-display mt-1 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-blue-300/90">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {item.description}
                    </p>

                    {item.disciplines && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.disciplines.map((sport) => (
                          <span
                            key={sport}
                            className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200"
                          >
                            {sport}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
