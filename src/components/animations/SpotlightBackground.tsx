import { useEffect, useState } from 'react';

/**
 * Subtle animated grid and mouse-following purple spotlight background.
 */
export function SpotlightBackground() {
  const [pos, setPos] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handleMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPos({ x, y });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="bg-grid-pattern absolute inset-0 opacity-35" />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${pos.x}% ${pos.y}%, rgba(139, 92, 246, 0.11), transparent 70%)`,
        }}
      />
      <div className="absolute -top-48 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#6D28D9]/15 blur-[130px]" />
    </div>
  );
}
