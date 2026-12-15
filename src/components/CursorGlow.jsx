import { useEffect, useState } from 'react';
import { useIsMobile, useReducedMotion } from '../hooks/useMediaPreferences';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile(1024);

  useEffect(() => {
    if (prefersReducedMotion || isMobile) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion, isMobile]);

  if (prefersReducedMotion || isMobile || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.04) 40%, transparent 75%)`,
      }}
    />
  );
}
