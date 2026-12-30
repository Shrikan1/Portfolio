import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

/** Mechanical press-wipe reveal (sharp, architectural, no mushy blur fades) */
export const PressReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'mask';
}> = ({ children, delay = 0, className = '', direction = 'up' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  const initial =
    direction === 'mask'
      ? { clipPath: 'inset(0 0 100% 0)', opacity: 1 }
      : direction === 'left'
      ? { x: -38, opacity: 0 }
      : direction === 'right'
      ? { x: 38, opacity: 0 }
      : { y: 36, opacity: 0 };

  const animate = inView
    ? direction === 'mask'
      ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
      : { x: 0, y: 0, opacity: 1 }
    : initial;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Scramble / typewriter decode effect for brutalist mono headers */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//#@%';

export const ScrambleText: React.FC<{
  text: string;
  className?: string;
  triggerOnView?: boolean;
}> = ({ text, className = '', triggerOnView = true }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(text);

  const runScramble = () => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iteration += 0.55;
      if (iteration >= text.length) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 24);
  };

  useEffect(() => {
    if (triggerOnView && inView) {
      runScramble();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
};

/** Animated numeric roll-up counter triggered on scroll into view */
export const CountUpText: React.FC<{
  value: string;
  duration?: number;
  className?: string;
}> = ({ value, duration = 1.25, className = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [output, setOutput] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setOutput(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const start = performance.now();

    let rafId = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = (target * eased).toFixed(decimals);
      setOutput(`${prefix}${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setOutput(value);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {output}
    </span>
  );
};

/** Scroll-velocity reactive infinite marquee (accelerates & skews subtly with scroll speed!) */
export const MarqueeStrip: React.FC<{
  items: string[];
  variant?: 'dark' | 'light' | 'hazard';
  fast?: boolean;
  reverse?: boolean;
}> = ({ items, variant = 'dark', fast = false, reverse = false }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.2], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1400, 0, 1400], [-6, 0, 6]);
  const x = useTransform(baseX, (v) => `${v}%`);
  const directionFactor = useRef(reverse ? -1 : 1);
  const paused = useRef(false);

  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    const baseSpeed = fast ? 3.2 : 2.1;
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < -0.1) directionFactor.current = reverse ? 1 : -1;
    else if (vf > 0.1) directionFactor.current = reverse ? -1 : 1;

    moveBy += directionFactor.current * Math.abs(vf) * 1.4 * (delta / 1000);
    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      className={`overflow-hidden border-y-2 border-ink py-3 select-none ${
        variant === 'dark'
          ? 'bg-obsidian text-paper'
          : variant === 'hazard'
          ? 'bg-stamp text-paper border-stamp'
          : 'bg-paper text-ink'
      }`}
    >
      <motion.div style={{ x, skewX }} className="flex w-max will-change-transform">
        {repeated.map((txt, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-display text-xl md:text-2xl tracking-[0.06em] px-6 whitespace-nowrap">
              {txt}
            </span>
            <span
              className={`w-2.5 h-2.5 rotate-45 shrink-0 ${
                variant === 'hazard' ? 'bg-paper' : 'bg-stamp'
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

/** Interactive 3D perspective tilt wrapper for brutalist case-study cards */
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}> = ({ children, className = '', maxTilt = 4.5 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const rotateX = useSpring(0, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Magnetic cursor pull wrapper for high-emphasis CTAs */
export const MagneticWrapper: React.FC<{
  children: React.ReactNode;
  strength?: number;
  className?: string;
}> = ({ children, strength = 0.25, className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useSpring(0, { stiffness: 320, damping: 22 });
  const y = useSpring(0, { stiffness: 320, damping: 22 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/** Scroll-drawn horizontal rule line */
export const ScrollRule: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  return (
    <motion.div
      ref={ref}
      initial={{ scaleX: 0 }}
      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
      className={`origin-left ${className}`}
    />
  );
};
