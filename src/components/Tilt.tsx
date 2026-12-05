import type { PointerEvent, ReactNode } from 'react';

/** Card that tilts toward the mouse and lights up under it. */
export function Tilt({ children, className = '', strength = 7 }: { children: ReactNode; className?: string; strength?: number }) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    el.style.setProperty('--x', `${x * 100}%`);
    el.style.setProperty('--y', `${y * 100}%`);
    el.style.setProperty('--ry', `${(x - 0.5) * strength}deg`);
    el.style.setProperty('--rx', `${(0.5 - y) * strength}deg`);
  };
  const leave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };
  return <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}
