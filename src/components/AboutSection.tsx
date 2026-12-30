import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { DEVELOPER } from '../data/portfolioData';
import { ScrambleText } from './Reveal';

/** Reliable mobile reveal wrapper for marker quotes with lively idle tilt */
const MobileMarkerQuote: React.FC<{
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
  underlineColor?: string;
}> = ({ children, className = '', rotate = 0, delay = 0, underlineColor = '#c81e1e' }) => {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(triggerRef, { once: true, amount: 'some' });

  return (
    <div ref={triggerRef} className={`inline-block ${className}`}>
      <motion.div
        initial={{ y: 22, opacity: 0, rotate: rotate - 3, scale: 0.94 }}
        animate={
          inView
            ? { y: 0, opacity: 1, rotate, scale: 1 }
            : { y: 22, opacity: 0, rotate: rotate - 3, scale: 0.94 }
        }
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, rotate: rotate + 2 }}
        className="group relative inline-block cursor-default select-none"
      >
        {children}
        <span
          aria-hidden="true"
          style={{ backgroundColor: underlineColor }}
          className="block h-[2.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out mt-1"
        />
      </motion.div>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth physical scroll spring so every part glides effortlessly both down & up
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  // Header & meta separate scroll entrance
  const titleX = useTransform(sp, [0.05, 0.36, 0.95], [-52, 0, 18]);
  const titleOpacity = useTransform(sp, [0.04, 0.24], [0, 1]);
  const metaX = useTransform(sp, [0.08, 0.36], [44, 0]);
  const metaOpacity = useTransform(sp, [0.08, 0.26], [0, 1]);

  // Centerpiece stipple portrait rising with commanding poster presence
  const portraitY = useTransform(sp, [0.06, 0.45, 0.95], [64, 0, -28]);
  const portraitScale = useTransform(sp, [0.06, 0.42, 0.95], [0.92, 1, 1.04]);
  const portraitOpacity = useTransform(sp, [0.06, 0.28], [0.3, 1]);

  // Subtle halftone ink aura behind the stipple portrait
  const auraScale = useTransform(sp, [0.1, 0.5, 0.95], [0.85, 1.05, 1.15]);

  // LEFT quotes — staggered independent scroll entrances + subtle drift
  const q1X = useTransform(sp, [0.06, 0.28, 0.95], [-64, 0, -10]);
  const q1R = useTransform(sp, [0.06, 0.28], [-8, -3]);
  const q1O = useTransform(sp, [0.06, 0.22], [0, 1]);

  const q2X = useTransform(sp, [0.10, 0.32, 0.95], [-72, 0, -14]);
  const q2Y = useTransform(sp, [0.10, 0.45, 0.95], [20, 0, -18]);
  const q2O = useTransform(sp, [0.10, 0.26], [0, 1]);

  const q3X = useTransform(sp, [0.14, 0.34], [-52, 0]);
  const q3O = useTransform(sp, [0.14, 0.30], [0, 1]);

  const q4X = useTransform(sp, [0.17, 0.38, 0.95], [-68, 0, -12]);
  const q4R = useTransform(sp, [0.17, 0.38], [-9, -3]);
  const q4O = useTransform(sp, [0.17, 0.32], [0, 1]);

  // CODE. / DEBUG. / DEPLOY. each enters independently (echoing IDK. IDC. IDGAF.)
  const codeX = useTransform(sp, [0.20, 0.38], [-58, 0]);
  const codeO = useTransform(sp, [0.20, 0.33], [0, 1]);
  const debugX = useTransform(sp, [0.24, 0.42], [-44, 0]);
  const debugO = useTransform(sp, [0.24, 0.37], [0, 1]);
  const deployX = useTransform(sp, [0.28, 0.45], [-64, 0]);
  const deployO = useTransform(sp, [0.28, 0.41], [0, 1]);

  // RIGHT quotes — echoing Reference/download.png
  const r1X = useTransform(sp, [0.08, 0.30, 0.95], [64, 0, 12]);
  const r1R = useTransform(sp, [0.08, 0.30], [9, 3]);
  const r1O = useTransform(sp, [0.08, 0.24], [0, 1]);

  const r2X = useTransform(sp, [0.13, 0.35, 0.95], [70, 0, 16]);
  const r2Y = useTransform(sp, [0.13, 0.45, 0.95], [18, 0, -18]);
  const r2O = useTransform(sp, [0.13, 0.29], [0, 1]);

  const r3X = useTransform(sp, [0.18, 0.40, 0.95], [62, 0, 12]);
  const r3R = useTransform(sp, [0.18, 0.40], [-7, -2]);
  const r3O = useTransform(sp, [0.18, 0.34], [0, 1]);

  const openX = useTransform(sp, [0.23, 0.44], [64, 0]);
  const openScale = useTransform(sp, [0.23, 0.44], [0.88, 1]);
  const openO = useTransform(sp, [0.23, 0.39], [0, 1]);

  // Bottom quote + scroll-drawn circled note
  const quoteY = useTransform(sp, [0.25, 0.44], [34, 0]);
  const quoteO = useTransform(sp, [0.25, 0.41], [0, 1]);
  const circleProgress = useTransform(sp, [0.27, 0.46], [0, 1]);

  // Interactive mouse 3D depth on the centerpiece stipple portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 24 });
  const smy = useSpring(my, { stiffness: 120, damping: 24 });
  const portraitShiftX = useTransform(smx, [-1, 1], [-12, 12]);
  const portraitShiftY = useTransform(smy, [-1, 1], [-8, 8]);
  const portraitRotateY = useTransform(smx, [-1, 1], [-5, 5]);
  const portraitRotateX = useTransform(smy, [-1, 1], [4, -4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative scroll-mt-16 md:scroll-mt-20 bg-paper text-ink py-12 md:py-16 px-4 sm:px-6 md:px-8 border-b-2 border-ink overflow-x-clip"
    >
      {/* Subtle newsprint halftone grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 halftone-dots opacity-[0.065]"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto">
        {/* TOP-LEFT "it's never too late to lock in." POSTER HEADER — mirroring Reference/download.png */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-0">
          <motion.div
            style={{ x: titleX, opacity: titleOpacity }}
            className="relative will-change-transform z-30"
          >
            <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-2 flex items-center gap-2">
              <motion.span
                animate={{ scale: [1, 1.35, 1] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                className="w-2 h-2 bg-stamp inline-block"
              />
              <ScrambleText text="SECTION 04 // ABOUT ME & MINDSET" />
            </div>

            <motion.div
              whileHover={{ rotate: -0.8, y: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="inline-block bg-[#f4f1ea] border border-ink/20 px-4 sm:px-7 pt-2.5 pb-2 shadow-[6px_6px_0_#0b0b0b]"
            >
              <p className="font-grotesk font-extrabold text-sm sm:text-base md:text-lg tracking-[-0.02em] text-ink leading-none mb-0.5">
                it&apos;s never too late to
              </p>
              <h2 className="font-grotesk font-black text-[clamp(3.2rem,8.2vw,6.2rem)] leading-[0.82] tracking-[-0.06em] lowercase text-ink">
                lock in
                <motion.span
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ repeat: Infinity, duration: 3.1, ease: 'easeInOut' }}
                  className="text-stamp inline-block origin-bottom"
                >
                  .
                </motion.span>
              </h2>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: metaX, opacity: metaOpacity }}
            className="font-mono text-[10px] tracking-[0.2em] text-ash md:text-right space-y-0.5 will-change-transform"
          >
            <div className="font-bold text-ink">{DEVELOPER.fullName}</div>
            <div>FULL STACK DEVELOPER // {DEVELOPER.shortLocation}</div>
            <div className="text-stamp font-bold">CGPA 9.12 / 10 &middot; 2023—2027</div>
          </motion.div>
        </div>

        {/* POSTER CANVAS — faithful to Reference/download.png */}
        <div className="relative">
          {/* DESKTOP 3-COLUMN ZINE COLLAGE */}
          <div className="hidden lg:grid grid-cols-[minmax(0,1fr)_minmax(390px,460px)_minmax(0,1fr)] items-start gap-0 max-w-[980px] mx-auto pt-0">
            {/* LEFT COLUMN — tightly hugging the portrait */}
            <div className="relative z-20 flex flex-col items-start gap-6 pt-8 pl-2">
              <motion.div
                style={{ x: q1X, rotate: q1R, opacity: q1O }}
                whileHover={{ scale: 1.07, rotate: 0 }}
                className="group cursor-default select-none will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
                  className="font-marker text-[1.75rem] xl:text-[2rem] leading-[1.02] uppercase text-ink"
                >
                  RULE NO. 1
                  <span className="block text-stamp text-[1.35rem] xl:text-[1.55rem]">
                    SHIP REAL CODE.
                  </span>
                </motion.div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-stamp origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: q2X, y: q2Y, opacity: q2O, rotate: -2 }}
                whileHover={{ scale: 1.06, rotate: 1 }}
                className="group pl-2 cursor-default select-none will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 5.4, delay: 0.4, ease: 'easeInOut' }}
                  className="font-script text-[2.2rem] xl:text-[2.55rem] leading-[0.88] uppercase text-ink"
                >
                  DO IT FOR
                  <br />
                  YOUR FUTURE
                  <br />
                  <span className="relative inline-block">
                    SELF
                    <svg
                      viewBox="0 0 110 14"
                      fill="none"
                      aria-hidden="true"
                      className="w-full h-3 -mt-1"
                    >
                      <motion.path
                        d="M2 8 Q 35 2, 70 9 T 108 5"
                        stroke="#c81e1e"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                      />
                    </svg>
                  </span>
                </motion.div>
              </motion.div>

              <motion.div
                style={{ x: q3X, opacity: q3O }}
                whileHover={{ x: 4 }}
                className="ml-6 pl-3 border-l-4 border-ink bg-paper/90 pr-3 py-1.5 will-change-transform"
              >
                <p className="font-grotesk font-black text-[13px] xl:text-sm leading-[1.15] uppercase tracking-[-0.015em] text-ink max-w-[185px]">
                  INSPIRED BY CLEAN SCHEMAS &amp; ZERO LINT ERRORS.
                </p>
              </motion.div>

              <motion.div
                style={{ x: q4X, rotate: q4R, opacity: q4O }}
                whileHover={{ scale: 1.07, rotate: 0 }}
                className="group cursor-default select-none will-change-transform pt-1"
              >
                <motion.div
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{ repeat: Infinity, duration: 5.1, delay: 0.9, ease: 'easeInOut' }}
                  className="font-marker text-[2.25rem] xl:text-[2.6rem] leading-[0.94] uppercase text-ink"
                >
                  IT&apos;S
                  <br />
                  YOU VS.
                  <br />
                  YOU
                </motion.div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-ink origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              {/* Stacked brutalist mantra echoing IDK. / IDC. / IDGAF. */}
              <div className="font-display text-[3.8rem] xl:text-[4.45rem] leading-[0.84] uppercase tracking-[-0.01em] select-none pt-3 pl-6">
                <motion.div
                  style={{ x: codeX, opacity: codeO }}
                  whileHover={{ x: 8, color: '#c81e1e' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="text-ink will-change-transform cursor-default"
                >
                  CODE.
                </motion.div>
                <motion.div
                  style={{ x: debugX, opacity: debugO }}
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="text-stamp will-change-transform cursor-default"
                >
                  DEBUG.
                </motion.div>
                <motion.div
                  style={{ x: deployX, opacity: deployO }}
                  whileHover={{ x: 8, color: '#c81e1e' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="text-ink will-change-transform cursor-default"
                >
                  DEPLOY.
                </motion.div>
              </div>
            </div>

            {/* CENTERPIECE STIPPLE PORTRAIT + BOTTOM QUOTE */}
            <div className="relative z-10 flex flex-col items-center -mt-4 lg:-mt-10">
              {/* Subtle halftone aura & floating crimson registration marks */}
              <motion.div
                aria-hidden="true"
                style={{ scale: auraScale }}
                className="pointer-events-none absolute top-[12%] left-1/2 -translate-x-1/2 w-[82%] aspect-square rounded-full halftone-dots opacity-[0.12] will-change-transform"
              />

              {/* Lively corner spark marks echoing hand-drawn ink accents */}
              <motion.span
                aria-hidden="true"
                animate={{ rotate: [0, 18, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-[10%] left-[4%] z-20 font-mono text-base font-bold text-stamp select-none"
              >
                +
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.45, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ repeat: Infinity, duration: 2.9, delay: 0.7, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-[54%] right-[0%] z-20 w-2.5 h-2.5 rounded-full bg-stamp"
              />

              <motion.div
                style={{
                  y: portraitY,
                  x: portraitShiftX,
                  scale: portraitScale,
                  opacity: portraitOpacity,
                  rotateY: portraitRotateY,
                  rotateX: portraitRotateX,
                  perspective: 1100,
                }}
                className="relative w-full will-change-transform"
              >
                <motion.div
                  style={{ y: portraitShiftY }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  className="group relative w-full"
                >
                  <img
                    src="/assets/about-stipple-portrait.png"
                    alt={`High-contrast stipple ink portrait of ${DEVELOPER.fullName}`}
                    className="w-full h-auto block select-none drop-shadow-[0_14px_24px_rgba(11,11,11,0.08)]"
                  />
                  {/* Soft bottom edge fade into paper so the stipple collar dissolves seamlessly */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-paper via-paper/55 to-transparent"
                  />
                </motion.div>
              </motion.div>

              {/* CENTER BOTTOM QUOTE + CIRCLED NOTE tucked tightly under the portrait like download.png */}
              <motion.div
                style={{ y: quoteY, opacity: quoteO }}
                className="relative z-20 w-full max-w-[440px] text-center -mt-3 px-2 will-change-transform"
              >
                <p className="font-grotesk font-extrabold italic text-[14px] xl:text-[15px] leading-[1.35] text-ink">
                  &ldquo;First solve the problem, then write the code &mdash; discipline
                  builds what talent starts.&rdquo;
                </p>

                <div className="relative inline-block px-12 py-4 mt-3">
                  <svg
                    viewBox="0 0 320 82"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                  >
                    <motion.path
                      d="M22 46 C10 14, 128 3, 232 10 C306 16, 314 54, 242 69 C152 84, 12 76, 16 42 C20 12, 142 8, 256 19"
                      stroke="#0b0b0b"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      style={{ pathLength: circleProgress }}
                    />
                  </svg>
                  <motion.span
                    animate={{ rotate: [-1.5, 0.8, -1.5] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                    className="font-script text-2xl text-ink leading-tight block whitespace-nowrap"
                  >
                    Build daily. Stay curious.
                  </motion.span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN — tightly hugging the portrait (echoing download.png!) */}
            <div className="relative z-20 flex flex-col items-end text-right gap-7 pt-6 pr-2">
              <motion.div
                style={{ x: r1X, rotate: r1R, opacity: r1O }}
                whileHover={{ scale: 1.07, rotate: 0 }}
                className="group cursor-default select-none will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{ repeat: Infinity, duration: 4.6, delay: 0.2, ease: 'easeInOut' }}
                  className="font-marker text-[1.85rem] xl:text-[2.1rem] leading-[0.98] uppercase text-ink"
                >
                  RISK IS
                  <br />
                  BETTER
                  <br />
                  THAN
                  <br />
                  <span className="text-stamp">REGRET.</span>
                </motion.div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-stamp origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: r2X, y: r2Y, opacity: r2O, rotate: -1.5 }}
                whileHover={{ scale: 1.06, rotate: 1 }}
                className="group cursor-default select-none will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 5.2, delay: 0.6, ease: 'easeInOut' }}
                  className="font-marker text-[1.75rem] xl:text-[2rem] leading-[1.0] uppercase text-ink"
                >
                  THE ONLY
                  <br />
                  LIMIT IS
                  <br />
                  YOUR MIND<span className="text-stamp">.</span>
                </motion.div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-ink origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: r3X, rotate: r3R, opacity: r3O }}
                whileHover={{ scale: 1.07, rotate: 0 }}
                className="group cursor-default select-none will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 4.9, delay: 1.0, ease: 'easeInOut' }}
                  className="font-marker text-[1.95rem] xl:text-[2.2rem] leading-[0.98] uppercase text-ink"
                >
                  TRUST
                  <br />
                  YOUR
                  <br />
                  VISION
                </motion.div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-stamp origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              {/* Magazine cutout ransom collage echoing "GOD IS GREAT" bottom-right */}
              <motion.div
                style={{ x: openX, scale: openScale, opacity: openO }}
                whileHover={{ rotate: -1.5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="select-none cursor-default flex flex-col items-end pt-4 will-change-transform"
              >
                <div className="flex items-center gap-1.5 leading-none">
                  <motion.span
                    whileHover={{ rotate: -6, y: -2 }}
                    className="font-masthead font-black text-4xl xl:text-[2.8rem] text-ink inline-block"
                  >
                    O
                  </motion.span>
                  <motion.span
                    whileHover={{ rotate: 4, y: -2 }}
                    className="font-display text-4xl xl:text-[2.6rem] text-paper bg-ink px-2 py-0.5 shadow-[3px_3px_0_#c81e1e] inline-block"
                  >
                    P
                  </motion.span>
                  <motion.span
                    whileHover={{ rotate: -4, y: -2 }}
                    className="font-masthead font-black text-4xl xl:text-[2.8rem] text-ink inline-block"
                  >
                    E
                  </motion.span>
                  <motion.span
                    whileHover={{ rotate: 6, y: -2 }}
                    className="font-condensed text-[2.8rem] xl:text-[3.1rem] text-stamp font-bold inline-block"
                  >
                    N
                  </motion.span>
                </div>

                <div className="font-masthead italic font-bold text-2xl xl:text-3xl text-ink/85 my-0.5 pr-4">
                  for
                </div>

                <div className="flex items-center leading-none">
                  <span className="font-display text-[2.5rem] xl:text-[2.95rem] tracking-[0.02em] text-ink uppercase">
                    INT
                  </span>
                  <span className="font-masthead font-black text-[2.4rem] xl:text-[2.8rem] text-stamp px-0.5 -rotate-6 inline-block">
                    E
                  </span>
                  <span className="font-display text-[2.5rem] xl:text-[2.95rem] tracking-[0.02em] text-ink uppercase">
                    RNSHIP
                  </span>
                </div>

                <div className="mt-2 pt-1.5 border-t border-ink/25 font-mono text-[9.5px] tracking-[0.12em] text-ash max-w-[240px]">
                  <span className="font-bold text-ink">{DEVELOPER.availability}</span>
                  <br />
                  {DEVELOPER.phone} &middot; {DEVELOPER.shortLocation}
                </div>
              </motion.div>
            </div>
          </div>

          {/* MOBILE & TABLET CLEAN STACKED POSTER */}
          <div className="lg:hidden flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[380px] mx-auto"
            >
              <img
                src="/assets/about-stipple-portrait.png"
                alt={`High-contrast stipple ink portrait of ${DEVELOPER.fullName}`}
                className="w-full h-auto block select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-paper via-paper/55 to-transparent"
              />
            </motion.div>

            <div className="w-full grid grid-cols-2 gap-x-4 gap-y-5 items-start max-w-[520px]">
              <MobileMarkerQuote rotate={-2} delay={0.04}>
                <div className="font-marker text-xl leading-[1.04] uppercase text-ink">
                  RULE NO. 1
                  <span className="block text-stamp text-base">SHIP REAL CODE.</span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={2} delay={0.08} className="justify-self-end text-right">
                <div className="font-marker text-xl leading-[1.02] uppercase text-ink">
                  RISK IS BETTER
                  <span className="block text-stamp">THAN REGRET.</span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={-2} delay={0.12}>
                <div className="font-script text-2xl leading-[0.92] uppercase text-ink">
                  DO IT FOR
                  <br />
                  YOUR FUTURE
                  <br />
                  <span className="underline decoration-stamp decoration-2 underline-offset-4">
                    SELF
                  </span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={1.5} delay={0.16} className="justify-self-end text-right">
                <div className="font-marker text-lg leading-[1.02] uppercase text-ink">
                  THE ONLY LIMIT
                  <br />
                  IS YOUR MIND<span className="text-stamp">.</span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={-3} delay={0.2} underlineColor="#0b0b0b">
                <div className="font-marker text-2xl leading-[0.96] uppercase text-ink">
                  IT&apos;S YOU
                  <br />
                  VS. YOU
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={-1.5} delay={0.24} className="justify-self-end text-right">
                <div className="font-marker text-2xl leading-[0.96] uppercase text-ink">
                  TRUST YOUR
                  <br />
                  VISION
                </div>
              </MobileMarkerQuote>
            </div>

            <div className="text-center max-w-[360px] space-y-3 pt-1">
              <p className="font-grotesk font-extrabold italic text-sm leading-relaxed text-ink">
                &ldquo;First solve the problem, then write the code &mdash; discipline
                builds what talent starts.&rdquo;
              </p>
              <div className="relative inline-block px-10 py-3.5">
                <svg
                  viewBox="0 0 320 82"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <motion.path
                    d="M22 46 C10 14, 128 3, 232 10 C306 16, 314 54, 242 69 C152 84, 12 76, 16 42 C20 12, 142 8, 256 19"
                    stroke="#0b0b0b"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <span className="font-script text-xl text-ink leading-tight block -rotate-1 whitespace-nowrap">
                  Build daily. Stay curious.
                </span>
              </div>
            </div>

            <div className="w-full max-w-[520px] flex flex-wrap items-end justify-between gap-6 pt-2">
              <div className="font-display text-4xl leading-[0.86] uppercase">
                <motion.div
                  initial={{ x: -24, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4 }}
                  className="text-ink"
                >
                  CODE.
                </motion.div>
                <motion.div
                  initial={{ x: -24, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="text-stamp"
                >
                  DEBUG.
                </motion.div>
                <motion.div
                  initial={{ x: -24, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: 0.16 }}
                  className="text-ink"
                >
                  DEPLOY.
                </motion.div>
              </div>

              <motion.div
                initial={{ x: 24, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="flex flex-col items-end text-right"
              >
                <div className="flex items-center gap-1 leading-none">
                  <span className="font-masthead font-black text-3xl text-ink">O</span>
                  <span className="font-display text-3xl text-paper bg-ink px-1.5 py-0.5 shadow-[2px_2px_0_#c81e1e]">
                    P
                  </span>
                  <span className="font-masthead font-black text-3xl text-ink">E</span>
                  <span className="font-condensed text-3xl text-stamp font-bold">N</span>
                </div>
                <div className="font-masthead italic font-bold text-xl text-ink/85 my-0.5">
                  for
                </div>
                <div className="font-display text-3xl tracking-[0.04em] leading-none text-ink uppercase">
                  INT<span className="text-stamp">E</span>RNSHIP
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
