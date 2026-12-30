import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { DEVELOPER, HERO_MANIFESTO_LINES } from '../data/portfolioData';

/** Exact razor-sharp registration crosshair from the poster */
const PosterCrosshair: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <line x1="14" y1="0" x2="14" y2="28" stroke="#0b0b0b" strokeWidth="1" />
    <line x1="0" y1="14" x2="28" y2="14" stroke="#0b0b0b" strokeWidth="1" />
    <circle cx="14" cy="14" r="3.4" fill="#f4f3ef" stroke="#c81e1e" strokeWidth="1.2" />
    <circle cx="14" cy="14" r="1.5" fill="#c81e1e" />
  </svg>
);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered depth-of-field scroll choreography as user scrolls off the poster
  const lettersY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const lettersScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const rightColY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const hatchY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);

  // Subtle interactive mouse-reactive depth parallax (opposite directions for crisp poster layers)
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const portraitShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const colShiftX = useTransform(smoothX, [-1, 1], [6, -6]);
  const hatchShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseX.set(nx);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[100svh] min-h-[680px] bg-[#f4f3ef] text-[#0b0b0b] overflow-hidden select-none flex items-center justify-center"
    >
      {/* Subtle full-bleed distressed matte paper grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 240 240\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'g\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23g)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Exact Poster Frame — identical proportions on BOTH desktop AND mobile */}
      <div className="relative w-full h-full max-w-[1440px] mx-auto overflow-hidden">
        {/* TOP-RIGHT DIAGONAL HATCH CORNER BLOCK (flush top edge with crisp red edge accent) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[6%] w-[12%] sm:w-[9%] md:w-[7.5%] max-w-[108px] h-[9%] sm:h-[11%] md:h-[12.5%] z-20 border-b-2 border-[#c81e1e]"
          style={{
            x: hatchShiftX,
            y: hatchY,
            backgroundImage:
              'repeating-linear-gradient(-45deg, #0b0b0b 0px, #0b0b0b 1.2px, transparent 1.2px, transparent 6px)',
          }}
        />

        {/* LAYER 1: ULTRA-TALL FULL-HEIGHT STACKED POSTER WORDS — razor-sharp typography */}
        <motion.div
          style={{ x: bgShiftX, y: lettersY, scale: lettersScale }}
          initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-[2.5%] sm:left-[3%] top-[1.5%] bottom-[1.5%] md:top-[2.5%] md:bottom-[2.5%] w-[66%] md:w-[63%] flex flex-col justify-between z-0"
        >
          {/* Upper word: SHRIKANT */}
          <div className="w-full h-[48.5%] md:h-[47.5%]">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label={DEVELOPER.firstName}
            >
              <text
                x="0"
                y="98"
                textLength="100"
                lengthAdjust="spacingAndGlyphs"
                fill="#070707"
                fontFamily="Anton, Impact, sans-serif"
                fontSize="126"
                letterSpacing="-1"
              >
                {DEVELOPER.firstName}
              </text>
            </svg>
          </div>

          {/* Lower word: DHOTRE */}
          <div className="w-full h-[48%] md:h-[47%]">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label={DEVELOPER.lastName}
            >
              <text
                x="0"
                y="98"
                textLength="100"
                lengthAdjust="spacingAndGlyphs"
                fill="#070707"
                fontFamily="Anton, Impact, sans-serif"
                fontSize="126"
                letterSpacing="-0.5"
              >
                {DEVELOPER.lastName}
              </text>
            </svg>
          </div>
        </motion.div>

        {/* Subtle organic ink flecks near bottom-right beside portrait jacket */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[8%] w-[36%] h-[22%] opacity-25 z-10"
          style={{
            backgroundImage:
              'radial-gradient(#0b0b0b 1.1px, transparent 1.1px), radial-gradient(#0b0b0b 0.7px, transparent 0.7px), radial-gradient(#0b0b0b 1.6px, transparent 1.6px)',
            backgroundSize: '23px 19px, 13px 17px, 41px 37px',
            backgroundPosition: '0 0, 7px 11px, 19px 5px',
          }}
        />

        {/* LAYER 2: TRANSPARENT CUTOUT PORTRAIT — FRONT & CENTER ABOVE LETTERS & FLECKS */}
        <motion.div
          style={{ x: portraitShiftX, y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 left-[-4%] w-[94%] max-w-[430px] sm:left-[10%] sm:w-[54%] sm:max-w-none md:left-[12%] md:w-auto md:max-w-[56%] lg:left-[15%] lg:max-w-[52%] md:h-[70%] lg:h-[74%] max-h-[78%] z-30 flex items-end"
        >
          <img
            src="/assets/hero-portrait-cutout.png"
            alt="Shrikant Dhotre portrait"
            className="w-full h-auto md:w-auto md:h-full max-w-full object-contain object-bottom block select-none"
          />
        </motion.div>

        {/* LAYER 3: RIGHT-HAND VERTICAL MANIFESTO COLUMN (identical proportions & clear on both desktop & mobile!) */}
        <motion.aside
          style={{ x: colShiftX, y: rightColY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.38, duration: 0.7 }}
          className="absolute right-[2.5%] sm:right-[4%] md:right-[5%] top-[11%] bottom-[42%] sm:top-[20%] sm:bottom-[12%] w-[28%] sm:w-[26%] md:w-[24%] z-40 flex flex-col items-center justify-center text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            className="mb-2 sm:mb-3 shrink-0"
          >
            <PosterCrosshair className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </motion.div>

          <h2
            className="font-bold uppercase text-[#0b0b0b] leading-none whitespace-nowrap pb-1.5 border-b border-[#c81e1e] mb-3 sm:mb-4"
            style={{
              fontFamily: '"Anton", "Impact", sans-serif',
              fontSize: 'clamp(0.58rem, 1.65vw, 1.2rem)',
              letterSpacing: '0.16em',
            }}
          >
            {DEVELOPER.name}
          </h2>

          <div className="w-full space-y-1.5 sm:space-y-3 md:space-y-4">
            {HERO_MANIFESTO_LINES.map((block, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + idx * 0.08, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + idx * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="origin-center w-2.5 sm:w-3 h-[1.5px] bg-[#c81e1e]/85 mb-1.5 sm:mb-2.5"
                />
                <p
                  className="font-grotesk uppercase text-[#111111]/88 font-semibold whitespace-pre-line leading-[1.42] sm:leading-[1.55]"
                  style={{
                    fontSize: 'clamp(5.2px, 0.74vw, 9.2px)',
                    letterSpacing: '0.09em',
                  }}
                >
                  {block}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.aside>

        {/* Minimal animated bottom-right scroll cue */}
        <motion.a
          href="#projects"
          aria-label="Scroll to Projects section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          data-cursor="SCROLL"
          className="hidden sm:flex absolute bottom-5 right-[5%] z-40 flex-col items-center gap-1.5 group"
        >
          <span className="font-mono text-[8px] font-bold tracking-[0.26em] text-[#0b0b0b]/75 group-hover:text-[#c81e1e] transition-colors">
            SCROLL
          </span>
          <span className="relative w-px h-8 bg-[#0b0b0b]/25 overflow-hidden">
            <motion.span
              animate={{ y: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-4 bg-[#c81e1e]"
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
};
