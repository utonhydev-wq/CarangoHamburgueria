import React, { useEffect, useState } from 'react';

interface Flake {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  swayPx: number;
  warm: boolean;
}

const ALL_FLAKES: Flake[] = [
  { id: 1, leftPercent: 4, sizePx: 3, durationSec: 13, delaySec: -2, opacity: 0.32, swayPx: 14, warm: false },
  { id: 2, leftPercent: 11, sizePx: 4, durationSec: 16, delaySec: -7, opacity: 0.28, swayPx: -18, warm: true },
  { id: 3, leftPercent: 18, sizePx: 2.5, durationSec: 11, delaySec: -4, opacity: 0.35, swayPx: 12, warm: false },
  { id: 4, leftPercent: 25, sizePx: 3.5, durationSec: 15, delaySec: -10, opacity: 0.25, swayPx: -14, warm: false },
  { id: 5, leftPercent: 32, sizePx: 3, durationSec: 12.5, delaySec: -1, opacity: 0.36, swayPx: 16, warm: true },
  { id: 6, leftPercent: 39, sizePx: 4.5, durationSec: 18, delaySec: -9, opacity: 0.22, swayPx: -20, warm: false },
  { id: 7, leftPercent: 46, sizePx: 2.5, durationSec: 11.5, delaySec: -5, opacity: 0.34, swayPx: 10, warm: false },
  { id: 8, leftPercent: 53, sizePx: 3.5, durationSec: 14.5, delaySec: -12, opacity: 0.28, swayPx: -16, warm: true },
  { id: 9, leftPercent: 60, sizePx: 3, durationSec: 13.5, delaySec: -3, opacity: 0.3, swayPx: 15, warm: false },
  { id: 10, leftPercent: 68, sizePx: 4, durationSec: 17, delaySec: -8, opacity: 0.24, swayPx: -12, warm: false },
  { id: 11, leftPercent: 75, sizePx: 2.5, durationSec: 10.8, delaySec: -6, opacity: 0.36, swayPx: 14, warm: true },
  { id: 12, leftPercent: 82, sizePx: 3.5, durationSec: 15.5, delaySec: -11, opacity: 0.26, swayPx: -18, warm: false },
  { id: 13, leftPercent: 89, sizePx: 3, durationSec: 12.8, delaySec: -2.5, opacity: 0.32, swayPx: 12, warm: false },
  { id: 14, leftPercent: 95, sizePx: 4, durationSec: 16.5, delaySec: -9.5, opacity: 0.25, swayPx: -14, warm: true },
  // Extra flakes shown only on tablet/desktop screens
  { id: 15, leftPercent: 8, sizePx: 2.5, durationSec: 14, delaySec: -6, opacity: 0.24, swayPx: 12, warm: false },
  { id: 16, leftPercent: 22, sizePx: 3, durationSec: 17.5, delaySec: -13, opacity: 0.22, swayPx: -15, warm: false },
  { id: 17, leftPercent: 36, sizePx: 2.5, durationSec: 12, delaySec: -8, opacity: 0.28, swayPx: 18, warm: true },
  { id: 18, leftPercent: 50, sizePx: 3, durationSec: 16, delaySec: -3.5, opacity: 0.22, swayPx: -12, warm: false },
  { id: 19, leftPercent: 64, sizePx: 3.5, durationSec: 14.8, delaySec: -10.5, opacity: 0.25, swayPx: 14, warm: false },
  { id: 20, leftPercent: 78, sizePx: 2.5, durationSec: 11.8, delaySec: -1.5, opacity: 0.3, swayPx: -16, warm: true },
  { id: 21, leftPercent: 92, sizePx: 3, durationSec: 15.2, delaySec: -7.5, opacity: 0.24, swayPx: 11, warm: false },
];

export const ChristmasSnow: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const sync = () => {
      setReducedMotion(motionQuery.matches);
      setIsMobile(mobileQuery.matches);
    };

    sync();
    motionQuery.addEventListener('change', sync);
    mobileQuery.addEventListener('change', sync);

    return () => {
      motionQuery.removeEventListener('change', sync);
      mobileQuery.removeEventListener('change', sync);
    };
  }, []);

  if (reducedMotion) return null;

  const visibleFlakes = isMobile
    ? ALL_FLAKES.slice(0, 8)
    : ALL_FLAKES.slice(0, 16);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {visibleFlakes.map((flake) => (
        <span
          key={flake.id}
          className={`snow-flake absolute top-0 rounded-full ${
            flake.warm ? 'bg-amber-brand/80' : 'bg-cream/90'
          }`}
          style={
            {
              left: `${flake.leftPercent}%`,
              width: `${flake.sizePx}px`,
              height: `${flake.sizePx}px`,
              animationDuration: `${flake.durationSec}s`,
              animationDelay: `${flake.delaySec}s`,
              '--snow-opacity': flake.opacity,
              '--snow-sway': `${flake.swayPx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
