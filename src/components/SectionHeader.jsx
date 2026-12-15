import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../animations/variants';
import { useReducedMotion } from '../hooks/useMediaPreferences';

export default function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: EASE_PREMIUM }}
      className={`mb-12 md:mb-16 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-blue-400/90 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        {index && (
          <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[11px] text-blue-300">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
