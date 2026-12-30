import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useSpring } from 'framer-motion';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const springX = useSpring(0, { stiffness: 650, damping: 38, mass: 0.2 });
  const springY = useSpring(0, { stiffness: 650, damping: 38, mass: 0.2 });

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    setIsTouch(touchDevice);
    if (touchDevice) return;

    const handleMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      setCoords({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [data-cursor]'
      ) as HTMLElement | null;

      if (interactive) {
        setIsPointer(true);
        const label = interactive.getAttribute('data-cursor');
        setHoverLabel(label);
      } else {
        setIsPointer(false);
        setHoverLabel(null);
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setHoverLabel(null);
      setIsPointer(false);
    };

    const handleScroll = () => {
      setHoverLabel(null);
      setIsPointer(false);
    };

    const handleDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [springX, springY]);

  if (isTouch || !visible) return null;

  return (
    <>
      {/* Crisp expanding editorial ink-ring ripples on click */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0.25, opacity: 0.85 }}
            animate={{ scale: 2.35, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none fixed z-[997] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-stamp hidden md:block"
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>

      {/* Main inverted crosshair / brutalist box */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[999] mix-blend-difference hidden md:flex items-center justify-center"
      >
        <motion.div
          animate={{
            width: hoverLabel ? 92 : isPointer ? 34 : 18,
            height: hoverLabel ? 30 : isPointer ? 34 : 18,
            borderRadius: hoverLabel ? 0 : isPointer ? 0 : 999,
          }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="border border-paper bg-paper/90 flex items-center justify-center relative"
        >
          {hoverLabel ? (
            <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-ink whitespace-nowrap">
              {hoverLabel}
            </span>
          ) : (
            <span className="w-[3px] h-[3px] bg-ink rounded-full" />
          )}
        </motion.div>

        {/* Crosshair ticks when idle */}
        {!hoverLabel && (
          <>
            <span className="absolute w-7 h-[1px] bg-paper/60 -z-10" />
            <span className="absolute h-7 w-[1px] bg-paper/60 -z-10" />
          </>
        )}
      </motion.div>

      {/* Tiny coordinate readout next to cursor */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: 18,
          translateY: 16,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[998] hidden lg:block mix-blend-difference"
      >
        <span className="font-mono text-[8px] tracking-[0.15em] text-paper/75">
          {String(coords.x).padStart(4, '0')}:{String(coords.y).padStart(4, '0')}
        </span>
      </motion.div>
    </>
  );
};
