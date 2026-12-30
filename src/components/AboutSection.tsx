import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { DEVELOPER } from '../data/portfolioData';
import { ScrambleText } from './Reveal';

/** Reliable mobile reveal wrapper for marker quotes */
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
        initial={{ y: 22, opacity: 0, rotate: rotate - 3 }}
        animate={
          inView
            ? { y: 0, opacity: 1, rotate }
            : { y: 22, opacity: 0, rotate: rotate - 3 }
        }
        transition={{ duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.04, rotate: rotate + 1.5 }}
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
  const titleX = useTransform(sp, [0.05, 0.38, 0.95], [-54, 0, 24]);
  const titleOpacity = useTransform(sp, [0.04, 0.25], [0, 1]);
  const metaX = useTransform(sp, [0.08, 0.38], [46, 0]);
  const metaOpacity = useTransform(sp, [0.08, 0.28], [0, 1]);

  // Centerpiece portrait rising independently
  const portraitY = useTransform(sp, [0.08, 0.48, 0.95], [72, 0, -34]);
  const portraitScale = useTransform(sp, [0.08, 0.46, 0.95], [0.92, 1, 1.035]);
  const portraitOpacity = useTransform(sp, [0.08, 0.3], [0.25, 1]);

  // Every LEFT quote enters and drifts on its own staggered scroll curve (all settle at opacity 1 by center!)
  const q1X = useTransform(sp, [0.06, 0.28, 0.95], [-68, 0, -14]);
  const q1R = useTransform(sp, [0.06, 0.3], [-9, -3]);
  const q1O = useTransform(sp, [0.06, 0.22], [0, 1]);

  const q2X = useTransform(sp, [0.10, 0.32, 0.95], [-76, 0, -18]);
  const q2Y = useTransform(sp, [0.10, 0.45, 0.95], [22, 0, -22]);
  const q2O = useTransform(sp, [0.10, 0.26], [0, 1]);

  const q3X = useTransform(sp, [0.14, 0.34], [-58, 0]);
  const q3O = useTransform(sp, [0.14, 0.3], [0, 1]);

  const q4X = useTransform(sp, [0.17, 0.38, 0.95], [-72, 0, -16]);
  const q4R = useTransform(sp, [0.17, 0.38], [-10, -4]);
  const q4O = useTransform(sp, [0.17, 0.32], [0, 1]);

  // CODE. / DEBUG. / DEPLOY. each enters & shifts separately while scrolling
  const codeX = useTransform(sp, [0.20, 0.38], [-60, 0]);
  const codeO = useTransform(sp, [0.20, 0.33], [0, 1]);
  const debugX = useTransform(sp, [0.24, 0.42], [-44, 0]);
  const debugO = useTransform(sp, [0.24, 0.37], [0, 1]);
  const deployX = useTransform(sp, [0.28, 0.45], [-66, 0]);
  const deployO = useTransform(sp, [0.28, 0.41], [0, 1]);

  // Every RIGHT quote enters and drifts on its own staggered scroll curve
  const r1X = useTransform(sp, [0.09, 0.32, 0.95], [68, 0, 16]);
  const r1R = useTransform(sp, [0.09, 0.32], [9, 3]);
  const r1O = useTransform(sp, [0.09, 0.25], [0, 1]);

  const r2X = useTransform(sp, [0.16, 0.38, 0.95], [76, 0, 20]);
  const r2Y = useTransform(sp, [0.16, 0.48, 0.95], [24, 0, -24]);
  const r2O = useTransform(sp, [0.16, 0.33], [0, 1]);

  const openX = useTransform(sp, [0.22, 0.43], [66, 0]);
  const openScale = useTransform(sp, [0.22, 0.43], [0.9, 1]);
  const openO = useTransform(sp, [0.22, 0.38], [0, 1]);

  // Bottom quote + circled note rises cleanly & draws completely by center scroll
  const quoteY = useTransform(sp, [0.26, 0.44], [38, 0]);
  const quoteO = useTransform(sp, [0.26, 0.42], [0, 1]);
  const circleProgress = useTransform(sp, [0.28, 0.46], [0, 1]);

  // Subtle interactive mouse 3D depth on the centerpiece stipple portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 24 });
  const smy = useSpring(my, { stiffness: 120, damping: 24 });
  const portraitShiftX = useTransform(smx, [-1, 1], [-10, 10]);
  const portraitRotateY = useTransform(smx, [-1, 1], [-4, 4]);
  const portraitRotateX = useTransform(smy, [-1, 1], [3, -3]);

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
        className="pointer-events-none absolute inset-0 halftone-dots opacity-[0.06]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto">
        {/* TOP-LEFT "lock in." POSTER HEADER — slides in separately on scroll */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-2">
          <motion.div
            style={{ x: titleX, opacity: titleOpacity }}
            className="relative will-change-transform"
          >
            <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-stamp" />
              <ScrambleText text="SECTION 04 // ABOUT ME & MINDSET" />
            </div>

            <div className="inline-block bg-newsprint border border-ink/15 px-4 sm:px-6 pt-2.5 pb-1.5 shadow-[6px_6px_0_#0b0b0b]">
              <p className="font-grotesk font-bold text-sm sm:text-base tracking-[-0.01em] text-ink leading-none mb-0.5">
                it&apos;s never too late to
              </p>
              <h2 className="font-grotesk font-black text-[clamp(3.1rem,8vw,5.8rem)] leading-[0.84] tracking-[-0.055em] lowercase text-ink">
                lock in<span className="text-stamp">.</span>
              </h2>
            </div>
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

        {/* POSTER CANVAS */}
        <div className="relative">
          {/* DESKTOP: Every single piece animates separately on scroll! */}
          <div className="hidden lg:block relative w-full max-w-[960px] mx-auto pt-2">
            {/* CENTERPIECE PORTRAIT */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center">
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
                className="pointer-events-auto w-[72%] max-w-[680px] flex justify-center will-change-transform"
              >
                <div className="group relative w-full">
                  <img
                    src="/assets/about-lockin-cutout.png"
                    alt={`High-contrast monochrome stipple portrait of ${DEVELOPER.fullName}`}
                    className="w-full h-auto block select-none mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </motion.div>
            </div>

            {/* LEFT QUOTES — each with its own independent scroll-driven entrance & drift */}
            <div className="relative z-20 flex flex-col items-start gap-4 w-[28%] pt-2 pb-10 pl-1">
              <motion.div
                style={{ x: q1X, rotate: q1R, opacity: q1O }}
                whileHover={{ scale: 1.05, rotate: -1 }}
                className="group inline-block cursor-default select-none will-change-transform"
              >
                <div className="font-marker text-2xl leading-[1.04] uppercase text-ink">
                  RULE NO. 1
                  <span className="block text-stamp text-xl">SHIP REAL CODE.</span>
                </div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-stamp origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: q2X, y: q2Y, opacity: q2O, rotate: -2 }}
                whileHover={{ scale: 1.04, rotate: 0 }}
                className="group inline-block pl-2 cursor-default select-none will-change-transform"
              >
                <div className="font-script text-3xl leading-[0.92] uppercase text-ink">
                  BUILD IT FOR
                  <br />
                  YOUR FUTURE
                  <br />
                  <span className="underline decoration-stamp decoration-2 underline-offset-4">
                    SELF
                  </span>
                </div>
              </motion.div>

              <motion.div
                style={{ x: q3X, opacity: q3O }}
                className="pl-3 border-l-4 border-ink bg-paper/85 pr-2 py-1 will-change-transform"
              >
                <p className="font-grotesk font-black text-xs leading-[1.2] uppercase tracking-[-0.01em] text-ink max-w-[170px]">
                  INSPIRED BY CLEAN SCHEMAS &amp; ZERO LINT ERRORS.
                </p>
              </motion.div>

              <motion.div
                style={{ x: q4X, rotate: q4R, opacity: q4O }}
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="group inline-block cursor-default select-none will-change-transform"
              >
                <div className="font-marker text-3xl leading-[0.96] uppercase text-ink">
                  IT&apos;S
                  <br />
                  YOU VS.
                  <br />
                  YOU
                </div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-ink origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              {/* Each stacked word slides in independently! */}
              <div className="font-display text-5xl leading-[0.85] uppercase tracking-[0.01em] select-none pt-1">
                <motion.div
                  style={{ x: codeX, opacity: codeO }}
                  className="text-ink will-change-transform"
                >
                  CODE.
                </motion.div>
                <motion.div
                  style={{ x: debugX, opacity: debugO }}
                  className="text-stamp will-change-transform"
                >
                  DEBUG.
                </motion.div>
                <motion.div
                  style={{ x: deployX, opacity: deployO }}
                  className="text-ink will-change-transform"
                >
                  DEPLOY.
                </motion.div>
              </div>
            </div>

            {/* RIGHT QUOTES — each with its own independent scroll-driven entrance & drift */}
            <div className="absolute top-2 right-1 z-20 flex flex-col items-end text-right gap-8 w-[28%] pt-2">
              <motion.div
                style={{ x: r1X, rotate: r1R, opacity: r1O }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="group inline-block cursor-default select-none will-change-transform"
              >
                <div className="font-marker text-2xl leading-[1.02] uppercase text-ink">
                  SHIPPING
                  <br />
                  BEATS
                  <br />
                  <span className="text-stamp">PLANNING.</span>
                </div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-stamp origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: r2X, y: r2Y, opacity: r2O, rotate: -2 }}
                whileHover={{ scale: 1.05, rotate: 0 }}
                className="group inline-block cursor-default select-none will-change-transform"
              >
                <div className="font-marker text-2xl leading-[1.02] uppercase text-ink">
                  TRUST
                  <br />
                  YOUR
                  <br />
                  PROCESS
                </div>
                <span
                  aria-hidden="true"
                  className="block h-[2.5px] w-full bg-ink origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1"
                />
              </motion.div>

              <motion.div
                style={{ x: openX, scale: openScale, opacity: openO }}
                whileHover={{ rotate: -1, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="select-none cursor-default flex flex-col items-end bg-paper/85 pl-3 pt-2 pb-1 mt-10 will-change-transform"
              >
                <div className="flex items-center gap-1 leading-none">
                  <span className="font-masthead font-black text-4xl text-ink">O</span>
                  <span className="font-display text-4xl text-paper bg-ink px-1.5 py-0.5">
                    P
                  </span>
                  <span className="font-masthead font-black text-4xl text-ink">E</span>
                  <span className="font-condensed text-4xl text-stamp font-bold">N</span>
                </div>
                <div className="font-masthead italic font-bold text-2xl text-ink/85 my-0.5">
                  for
                </div>
                <div className="font-display text-4xl tracking-[0.04em] leading-none text-ink uppercase">
                  INT<span className="text-stamp">E</span>RNSHIP
                </div>
                <p className="mt-1.5 font-mono text-[9px] tracking-[0.12em] text-ash max-w-[230px]">
                  {DEVELOPER.availability} &middot; {DEVELOPER.phone}
                </p>
              </motion.div>
            </div>

            {/* CENTER BOTTOM QUOTE + SCROLL-DRAWN SVG CIRCLED NOTE */}
            <motion.div
              style={{ y: quoteY, opacity: quoteO }}
              className="relative z-20 mx-auto max-w-[460px] text-center -mt-12 pb-1 bg-paper/95 px-5 py-3 border-t border-ink/15 will-change-transform"
            >
              <p className="font-grotesk font-semibold italic text-sm leading-relaxed text-ink">
                &ldquo;First solve the problem, then write the code &mdash; discipline
                builds what talent starts.&rdquo;
              </p>

              <div className="relative inline-block px-9 py-3.5 mt-2">
                <svg
                  viewBox="0 0 280 76"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <motion.ellipse
                    cx="140"
                    cy="38"
                    rx="132"
                    ry="31"
                    stroke="#0b0b0b"
                    strokeWidth="1.4"
                    strokeDasharray="6 3"
                    style={{ pathLength: circleProgress }}
                  />
                </svg>
                <span className="font-script text-xl sm:text-2xl text-ink leading-tight block -rotate-1 whitespace-nowrap">
                  Build daily. Stay curious.
                </span>
              </div>
            </motion.div>
          </div>

          {/* MOBILE & TABLET CLEAN STACKED POSTER */}
          <div className="lg:hidden flex flex-col items-center gap-7">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[460px] mx-auto"
            >
              <img
                src="/assets/about-lockin-cutout.png"
                alt={`High-contrast monochrome stipple portrait of ${DEVELOPER.fullName}`}
                className="w-full h-auto block select-none mix-blend-multiply"
              />
            </motion.div>

            <div className="w-full grid grid-cols-2 gap-x-4 gap-y-6 items-start">
              <MobileMarkerQuote rotate={-2} delay={0.05}>
                <div className="font-marker text-xl leading-[1.06] uppercase text-ink">
                  RULE NO. 1
                  <span className="block text-stamp text-base">SHIP REAL CODE.</span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={2} delay={0.1} className="justify-self-end text-right">
                <div className="font-marker text-xl leading-[1.06] uppercase text-ink">
                  SHIPPING
                  <span className="block text-stamp">BEATS PLANNING.</span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={-2} delay={0.14}>
                <div className="font-script text-2xl leading-[0.95] uppercase text-ink">
                  BUILD IT FOR
                  <br />
                  YOUR FUTURE
                  <br />
                  <span className="underline decoration-stamp decoration-2 underline-offset-4">
                    SELF
                  </span>
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote rotate={-2} delay={0.18} className="justify-self-end text-right">
                <div className="font-marker text-2xl leading-[1.02] uppercase text-ink">
                  TRUST YOUR
                  <br />
                  PROCESS
                </div>
              </MobileMarkerQuote>

              <MobileMarkerQuote
                rotate={-3}
                delay={0.22}
                underlineColor="#0b0b0b"
                className="col-span-2 justify-self-center text-center"
              >
                <div className="font-marker text-2xl leading-[0.98] uppercase text-ink">
                  IT&apos;S YOU VS. YOU
                </div>
              </MobileMarkerQuote>
            </div>

            <div className="text-center max-w-[360px] space-y-3">
              <p className="font-grotesk font-semibold italic text-sm leading-relaxed text-ink">
                &ldquo;First solve the problem, then write the code &mdash; discipline
                builds what talent starts.&rdquo;
              </p>
              <div className="relative inline-block px-7 py-3">
                <svg
                  viewBox="0 0 280 72"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <motion.ellipse
                    cx="140"
                    cy="36"
                    rx="132"
                    ry="29"
                    stroke="#0b0b0b"
                    strokeWidth="1.4"
                    strokeDasharray="6 3"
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

            <div className="w-full flex flex-wrap items-end justify-between gap-6 pt-2">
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
                  <span className="font-display text-3xl text-paper bg-ink px-1.5 py-0.5">P</span>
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
