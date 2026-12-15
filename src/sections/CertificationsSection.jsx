import { motion } from 'framer-motion';
import { BadgeCheck, Calendar } from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/variants';
import SectionHeader from '../components/SectionHeader';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

export default function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Verified Learning"
          title="Certifications"
          subtitle="Structured coursework and innovation challenge participation."
        />

        <motion.div
          variants={staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.article
              key={`${cert.title}-${cert.issuer}`}
              variants={staggerItem}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  {cert.year && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-xs text-violet-200">
                      <Calendar className="h-3 w-3" />
                      {cert.year}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-white">{cert.title}</h3>
              </div>

              <p className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-400">
                {cert.issuer}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
