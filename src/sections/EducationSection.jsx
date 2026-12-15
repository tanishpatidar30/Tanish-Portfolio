import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EASE_PREMIUM } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { EDUCATION_LIST } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Academic Background"
          title="Education"
          subtitle="Building a strong foundation in Computer Science & Engineering principles."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-blue-500 via-violet-500/60 to-transparent sm:left-3"
          />

          {EDUCATION_LIST.map((edu) => (
            <motion.article
              key={`${edu.degree}-${edu.institution}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM }}
              className="glass-panel group relative rounded-2xl p-6 transition-all duration-300 hover:border-blue-400/35 sm:p-8"
            >
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-blue-400 bg-[#050814] shadow-[0_0_14px_rgba(59,130,246,0.7)] sm:-left-[37px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              </span>

              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.degree}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {edu.specialization}
                  </h3>

                  <p className="text-base font-medium text-slate-200 sm:text-lg">
                    {edu.institution}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-blue-400" />
                      {edu.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-violet-400" />
                      Expected Graduation: {edu.expectedGraduation}
                    </span>
                  </div>
                </div>

                {/* Academic Metrics Block */}
                <div className="flex shrink-0 flex-row gap-4 sm:flex-col lg:items-end">
                  <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-br from-blue-500/10 to-violet-500/10 px-6 py-4 text-left lg:text-right">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 lg:justify-end">
                      <Award className="h-3.5 w-3.5 text-violet-300" />
                      <span>CGPA</span>
                    </div>
                    <p className="font-display text-gradient-accent mt-1 text-3xl font-bold">
                      {edu.cgpa}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
