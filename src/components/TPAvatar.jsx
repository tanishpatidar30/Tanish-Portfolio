import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

/**
 * Circular TP monogram avatar designed to seamlessly accept a real photograph
 * via `photoUrl` in the future without altering surrounding layout.
 */
export default function TPAvatar({ size = 'lg', photoUrl = PROFILE.photoUrl }) {
  const prefersReducedMotion = useReducedMotion();

  const dimensions =
    size === 'sm'
      ? 'h-9 w-9 text-xs'
      : size === 'md'
      ? 'h-20 w-20 text-2xl'
      : 'h-32 w-32 sm:h-40 sm:w-40 text-4xl sm:text-5xl';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${dimensions}`}
    >
      {/* Ambient Outer Halo */}
      {size !== 'sm' && (
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-500/30 via-cyan-400/20 to-violet-500/30 blur-xl"
        />
      )}

      {/* Gradient Glowing Border Ring */}
      <div
        className={`relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 p-[2px] shadow-[0_0_30px_rgba(59,130,246,0.28)] ${
          !prefersReducedMotion && size !== 'sm' ? 'animate-border-shimmer' : ''
        }`}
      >
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#070c1d]">
          {/* Subtle Inner Radial Lighting */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.24),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(139,92,246,0.22),transparent_60%)]"
          />

          {photoUrl ? (
            <img
              src={photoUrl}
              alt={`${PROFILE.name} portrait`}
              className="relative z-10 h-full w-full object-cover"
            />
          ) : (
            <span
              aria-label={`${PROFILE.name} initials`}
              className="font-display relative z-10 font-bold tracking-tight text-gradient select-none"
            >
              {PROFILE.initials}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
