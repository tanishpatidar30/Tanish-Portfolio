import { Suspense, lazy } from 'react';
import { useIsMobile, useReducedMotion } from '../hooks/useMediaPreferences';

const AmbientThreeScene = lazy(() => import('./AmbientThreeScene'));

export default function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050814]"
    >
      {/* Subtle Architectural Grid */}
      <div className="grid-pattern absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />

      {/* Atmospheric Glowing Orbs */}
      <div
        className={`absolute -top-36 -left-32 h-[480px] w-[480px] rounded-full bg-blue-600/18 blur-[120px] ${
          prefersReducedMotion ? '' : 'animate-orb-slow'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-36 h-[460px] w-[460px] rounded-full bg-violet-600/16 blur-[130px] ${
          prefersReducedMotion ? '' : 'animate-orb-reverse'
        }`}
      />
      <div className="absolute -bottom-44 left-1/3 h-[420px] w-[540px] rounded-full bg-cyan-500/10 blur-[130px]" />

      {/* Lightweight Lazy-Loaded 3D Ambient Scene */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 opacity-80">
          <Suspense fallback={null}>
            <AmbientThreeScene isMobile={isMobile} />
          </Suspense>
        </div>
      )}

      {/* Subtle Vignette for Crisp Text Contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_0%,rgba(5,8,20,0.55)_75%,#050814_100%)]" />
    </div>
  );
}
