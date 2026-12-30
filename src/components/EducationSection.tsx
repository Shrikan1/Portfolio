import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE, EducationEntry } from '../data/portfolioData';
import { PressReveal, ScrambleText } from './Reveal';

/** Dynamic hand-drawn marker tags that morph in the sticky background collage as you scroll */
const DOODLE_META: Record<
  string,
  { tagTop: string; tagSide: string; tagBottom: string; stamp: string }
> = {
  'exp-crossq': {
    tagTop: 'LIVE PROD!',
    tagSide: '40 TABLES',
    tagBottom: 'ZERO LINT',
    stamp: 'FREELANCE',
  },
  'exp-placito': {
    tagTop: '200+ DEVS',
    tagSide: 'DOCKER',
    tagBottom: 'AI EDITOR',
    stamp: 'EXPERIENCE',
  },
  'edu-btech': {
    tagTop: '9.12 CGPA',
    tagSide: 'MIT CAMPUS',
    tagBottom: '2023—2027',
    stamp: 'EDUCATION',
  },
  'edu-certs': {
    tagTop: 'VERIFIED!',
    tagSide: 'NAT. SEMINAR',
    tagBottom: 'MERN + SEC',
    stamp: 'CREDENTIALS',
  },
};

/** Torn white paper flecks drifting softly at different depths */
const PAPER_FLECKS = [
  { className: 'top-[16%] left-[8%] w-3.5 h-1.5 -rotate-12', d: 5.2, y: -12 },
  { className: 'top-[32%] left-[4%] w-5 h-2 rotate-[18deg]', d: 6.1, y: 10 },
  { className: 'top-[44%] right-[12%] w-4 h-2 -rotate-[26deg]', d: 4.8, y: -14 },
  { className: 'top-[64%] left-[12%] w-4 h-1.5 rotate-[34deg]', d: 5.7, y: 12 },
  { className: 'top-[78%] left-[32%] w-3 h-5 rotate-[22deg]', d: 6.4, y: -10 },
  { className: 'top-[22%] right-[36%] w-3 h-1.5 rotate-[8deg]', d: 5.5, y: 9 },
];

/** Hand-drawn 5-point doodle star echoing the reference bust annotations */
const DoodleStar: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0,
}) => (
  <motion.svg
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
    animate={{ rotate: [0, 10, -7, 0], scale: [1, 1.09, 0.96, 1] }}
    transition={{ repeat: Infinity, duration: 5.6, delay, ease: 'easeInOut' }}
  >
    <motion.path
      d="M18 3 L21.8 29.5 L5.5 12.5 L30.5 12.5 L14.2 29.5 Z"
      stroke="#0b0b0b"
      strokeWidth="1.5"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.2 + delay, ease: [0.22, 1, 0.36, 1] }}
    />
  </motion.svg>
);

/** Sticky full-viewport neo-classical collage stage driven by scroll progress + active milestone */
const StickyCollageBackdrop: React.FC<{
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  activeEntry: EducationEntry;
  activeIndex: number;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}> = ({ scrollProgress, activeEntry, activeIndex, mouseX, mouseY }) => {
  const doodle = DOODLE_META[activeEntry.id] ?? DOODLE_META['exp-crossq'];
  const smoothScroll = useSpring(scrollProgress, { stiffness: 120, damping: 24, mass: 0.35 });

  // Scroll-driven depth choreography across every collage plane
  const gridY = useTransform(smoothScroll, [0, 1], ['0%', '-14%']);
  const panelY = useTransform(smoothScroll, [0, 1], ['4%', '-8%']);
  const panelSkewY = useTransform(smoothScroll, [0, 0.5, 1], [0, -1.5, 1]);
  const accentBlockX = useTransform(smoothScroll, [0, 1], ['0%', '-10%']);

  const roseY = useTransform(smoothScroll, [0, 1], ['6%', '-16%']);
  const roseRotate = useTransform(smoothScroll, [0, 1], [-8, 12]);
  const roseScale = useTransform(smoothScroll, [0, 0.5, 1], [0.96, 1.05, 0.98]);

  const serifTopX = useTransform(smoothScroll, [0, 1], ['-6%', '10%']);
  const serifMidX = useTransform(smoothScroll, [0, 1], ['8%', '-12%']);

  // Marble bust shifts subtly with scroll & leans with cursor
  const bustScrollY = useTransform(smoothScroll, [0, 1], ['6%', '-4%']);
  const bustScrollScale = useTransform(smoothScroll, [0, 0.5, 1], [0.95, 1.03, 0.99]);
  const bustScrollRotate = useTransform(smoothScroll, [0, 0.5, 1], [-2, 1.5, -1.5]);

  const smx = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smy = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const bustMouseX = useTransform(smx, [-1, 1], [-14, 14]);
  const bustMouseY = useTransform(smy, [-1, 1], [-9, 9]);
  const bustRotateY = useTransform(smx, [-1, 1], [-6, 6]);
  const roseMouseX = useTransform(smx, [-1, 1], [16, -16]);

  const progressScaleY = useTransform(smoothScroll, [0, 1], [0, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 h-[100svh] -mb-[100svh] w-full overflow-hidden z-0 select-none"
    >
      {/* Subtle gallery matte paper grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 220 220\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.88\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* LAYER 1: Fine Architectural Blueprint Grid on upper-right & full depth */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(to right, rgba(11,11,11,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,11,0.1) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        className="absolute inset-x-0 top-0 h-[120%] opacity-80"
      />

      {/* Stronger blueprint highlight grid block echoing the reference */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(to right, rgba(11,11,11,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,11,0.2) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        className="hidden sm:block absolute top-[8%] right-[6%] w-[44%] h-[52%] opacity-75"
      />

      {/* LAYER 2: Signature Matte Charcoal/Ink Vertical Poster Block */}
      <motion.div
        style={{ y: panelY, skewY: panelSkewY }}
        className="absolute left-[4%] lg:left-[7%] top-[10%] bottom-[8%] w-[58%] sm:w-[40%] lg:w-[27%] bg-charcoal border-l-4 border-stamp shadow-[16px_16px_0_rgba(11,11,11,0.16)]"
      >
        {/* Grain inside dark block */}
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 180 180\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'g\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23g)\'/%3E%3C/svg%3E")',
          }}
        />
        {/* 3 crisp stacked paper/crimson square marks from reference bottom-left */}
        <div className="absolute left-4 bottom-5 flex flex-col gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ repeat: Infinity, duration: 2.6, delay: dot * 0.35 }}
              className={dot === 1 ? 'w-2 h-2 bg-stamp' : 'w-2 h-2 bg-paper'}
            />
          ))}
        </div>
      </motion.div>

      {/* Secondary lower aged-newsprint architectural block with subtle crimson top edge */}
      <motion.div
        style={{ x: accentBlockX }}
        className="hidden md:block absolute right-[4%] bottom-[8%] w-[30%] h-[28%] bg-aged border-t-4 border-stamp/90"
      />

      {/* LAYER 3: Vintage Botanical Rose Engraving curving across slate-blue & paper */}
      <motion.div
        style={{ x: roseMouseX, y: roseY, rotate: roseRotate, scale: roseScale }}
        className="absolute left-[-12%] sm:left-[-4%] lg:left-[1%] top-[6%] w-[95%] sm:w-[62%] lg:w-[44%] mix-blend-multiply opacity-75 lg:opacity-90"
      >
        <img
          src="/assets/edu-botanical-rose.jpg"
          alt=""
          className="w-full h-auto block brightness-105 contrast-125"
        />
      </motion.div>

      {/* Second faint mirrored botanical echo on far right */}
      <motion.div
        style={{ y: roseY }}
        className="hidden lg:block absolute right-[-8%] bottom-[12%] w-[32%] mix-blend-multiply opacity-35 rotate-180"
      >
        <img
          src="/assets/edu-botanical-rose.jpg"
          alt=""
          className="w-full h-auto block brightness-105 contrast-125"
        />
      </motion.div>

      {/* LAYER 4: Giant Hollow Classical Serif Drop-Caps drifting with scroll */}
      <motion.div
        style={{ x: serifTopX }}
        className="absolute top-[11%] left-[6%] lg:left-[12%] flex items-start gap-2 sm:gap-3 opacity-90"
      >
        <span
          className="font-masthead font-black text-[clamp(4.8rem,12vw,9.6rem)] leading-[0.7] text-paper"
          style={{
            WebkitTextStroke: '2px #0b0b0b',
            filter: 'drop-shadow(5px 5px 0 rgba(200,30,30,0.28))',
          }}
        >
          E
        </span>
        <span
          className="font-grotesk font-bold text-[clamp(1.05rem,2.6vw,2rem)] tracking-[0.26em] uppercase mt-5 sm:mt-8 text-transparent"
          style={{ WebkitTextStroke: '1px #0b0b0b' }}
        >
          xperience
        </span>
      </motion.div>

      <motion.div
        style={{ x: serifMidX }}
        className="absolute bottom-[16%] sm:bottom-[14%] left-[2%] lg:left-[6%] flex items-end gap-2 sm:gap-3 opacity-85"
      >
        <span
          className="font-masthead font-black text-[clamp(4.4rem,12vw,9.5rem)] leading-[0.7] text-paper"
          style={{ WebkitTextStroke: '2px #c81e1e' }}
        >
          E
        </span>
        <span className="font-grotesk font-bold text-xs sm:text-base tracking-[0.42em] lowercase text-ink bg-paper/90 px-2 py-0.5 mb-2 border border-ink/20">
          ducation
        </span>
      </motion.div>

      {/* LAYER 5: Centerpiece Cutout Marble Bust Sculpture — Living Background Anchor */}
      <motion.div
        style={{
          x: bustMouseX,
          y: bustMouseY,
          rotateY: bustRotateY,
          perspective: 1100,
        }}
        className="absolute bottom-[-2%] left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-[8%] w-[86%] max-w-[460px] sm:max-w-[500px] lg:w-[40%] lg:max-w-[560px] opacity-65 sm:opacity-75 lg:opacity-95"
      >
        <motion.div
          style={{
            y: bustScrollY,
            scale: bustScrollScale,
            rotate: bustScrollRotate,
          }}
          className="relative w-full"
        >
          <img
            src="/assets/edu-bust-collage.png"
            alt=""
            className="w-full h-auto block"
            style={{
              filter:
                'drop-shadow(3px 0 0 #f0ede6) drop-shadow(-3px 0 0 #f0ede6) drop-shadow(0 3px 0 #f0ede6) drop-shadow(0 -3px 0 #f0ede6) drop-shadow(0 22px 34px rgba(11,11,11,0.26))',
            }}
          />

          {/* Periodic frosted glint sweeping across sunglasses */}
          <motion.div
            animate={{ x: ['-130%', '190%'] }}
            transition={{
              repeat: Infinity,
              repeatDelay: 4.2,
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-[28%] left-[12%] w-[52%] h-[18%] overflow-hidden -rotate-6"
          >
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/55 to-transparent skew-x-[-22deg]" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* LAYER 6: Scroll-Synced Dynamic Marker Doodles anchored on desktop left stage */}
      <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[48%]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEntry.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="relative w-full h-full"
          >
            {/* Top marker callout */}
            <motion.div
              initial={{ scale: 1.35, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: -7, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.05 }}
              className="absolute top-[30%] right-[10%] border-2 border-ink bg-paper px-3 py-1 font-marker text-base text-ink shadow-[4px_4px_0_#0b0b0b]"
            >
              {doodle.tagTop}
            </motion.div>

            {/* Draw-on SVG curved arrow */}
            <svg
              viewBox="0 0 120 70"
              fill="none"
              className="absolute top-[35%] right-[22%] w-24 h-14"
            >
              <motion.path
                d="M108 6 C 72 22, 42 28, 12 60"
                stroke="#0b0b0b"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M10 49 L12 61 L23 58"
                stroke="#0b0b0b"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25, delay: 0.6 }}
              />
            </svg>

            {/* Dark side marker tag */}
            <motion.div
              initial={{ x: -16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.14 }}
              className="absolute bottom-[25%] right-[8%] bg-ink text-paper px-3 py-1 font-marker text-sm tracking-wide shadow-[4px_4px_0_#c81e1e]"
            >
              {doodle.tagSide}
            </motion.div>

            {/* Handwritten bottom underline stamp */}
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.32, delay: 0.2 }}
              className="absolute bottom-[9%] left-[12%] font-marker text-xl text-paper drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
            >
              {doodle.tagBottom}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.42, delay: 0.28 }}
                className="block origin-left h-[2.5px] bg-stamp mt-0.5"
              />
            </motion.div>

            {/* Live status plate showing which milestone you're scrolled into */}
            <div className="absolute top-[16%] left-[10%] flex items-center gap-2 bg-paper border border-ink px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.2em] text-ink">
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="w-1.5 h-1.5 rounded-full bg-stamp"
              />
              {String(activeIndex + 1).padStart(2, '0')} / {String(EDUCATION_TIMELINE.length).padStart(2, '0')} · {doodle.stamp}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hand-drawn twinkling stars */}
      <DoodleStar className="hidden sm:block absolute top-[21%] left-[38%] w-8 h-8" delay={0} />
      <DoodleStar className="hidden sm:block absolute bottom-[27%] left-[13%] w-7 h-7" delay={0.9} />

      {/* Drifting torn paper flecks */}
      {PAPER_FLECKS.map((fleck, idx) => (
        <motion.span
          key={idx}
          animate={{ y: [0, fleck.y, 0], opacity: [0.6, 0.98, 0.6] }}
          transition={{
            repeat: Infinity,
            duration: fleck.d,
            delay: idx * 0.45,
            ease: 'easeInOut',
          }}
          className={`absolute bg-paper shadow-sm ${fleck.className}`}
        />
      ))}

      {/* Subtle right-edge scroll elevation rail on desktop */}
      <div className="hidden xl:flex flex-col items-center gap-2 absolute right-5 top-1/2 -translate-y-1/2">
        <span className="vertical-rl font-mono text-[8px] font-bold tracking-[0.24em] text-ink/60">
          SCROLL RECORD
        </span>
        <div className="relative w-[2px] h-32 bg-ink/15 overflow-hidden">
          <motion.div
            style={{ scaleY: progressScaleY, originY: 0 }}
            className="w-full h-full bg-stamp"
          />
        </div>
        <span className="font-mono text-[9px] font-bold text-stamp">
          0{activeIndex + 1}
        </span>
      </div>
    </div>
  );
};

/** Individual Scrollable Milestone Plate — auto-activates sticky collage & subtle scroll depth on desktop */
const ScrollMilestoneCard: React.FC<{
  entry: EducationEntry;
  index: number;
  isActive: boolean;
  onEnterView: (index: number) => void;
}> = ({ entry, index, isActive, onEnterView }) => {
  const ref = useRef<HTMLElement | null>(null);
  const inCenter = useInView(ref, { margin: '-35% 0px -35% 0px' });

  const { scrollYProgress: cardScroll } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const cardParallaxY = useTransform(cardScroll, [0, 0.5, 1], [34, 0, -22]);
  const cardScale = useTransform(cardScroll, [0, 0.25, 0.75, 1], [0.97, 1, 1, 0.985]);

  useEffect(() => {
    if (inCenter) onEnterView(index);
  }, [inCenter, index, onEnterView]);

  // Subtle interactive cursor sheen inside each card
  const sx = useMotionValue(50);
  const sy = useMotionValue(40);
  const ssx = useSpring(sx, { stiffness: 180, damping: 26 });
  const ssy = useSpring(sy, { stiffness: 180, damping: 26 });
  const sheen = useMotionTemplate`radial-gradient(360px circle at ${ssx}% ${ssy}%, rgba(200,30,30,0.08), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    sx.set(((e.clientX - r.left) / r.width) * 100);
    sy.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ y: cardParallaxY, scale: cardScale }}
      className={`group relative bg-paper border-2 border-ink overflow-hidden transition-shadow duration-300 will-change-transform ${
        isActive
          ? 'shadow-[10px_10px_0_#0b0b0b]'
          : 'shadow-[5px_5px_0_rgba(11,11,11,0.18)]'
      }`}
    >
      {/* Interactive subtle crimson cursor sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Top metadata index bar */}
      <div
        className={`relative z-10 flex items-center justify-between gap-2 px-4 sm:px-6 py-2.5 border-b-2 transition-colors duration-300 ${
          isActive
            ? 'bg-ink text-paper border-stamp'
            : 'bg-newsprint text-ink border-ink/25'
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em]">
          <span className="w-2 h-2 shrink-0 bg-stamp" />
          <span>
            ENTRY {String(index + 1).padStart(2, '0')} / {String(EDUCATION_TIMELINE.length).padStart(2, '0')}
          </span>
        </div>
        <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.18em]">
          {entry.period}
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 p-5 sm:p-7 md:p-8">
        {/* Spring-animated rubber stamp seal */}
        <motion.div
          initial={{ scale: 1.75, rotate: -14, opacity: 0 }}
          whileInView={{ scale: 1, rotate: -4, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 19, delay: 0.14 }}
          className="hidden sm:inline-flex float-right items-center gap-1.5 border-2 border-stamp text-stamp bg-paper px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] ml-3 mb-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-stamp" />
          {entry.score}
        </motion.div>

        <div className="mb-2.5">
          <span className="inline-block border border-ink/50 bg-newsprint px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-ink">
            {entry.stamp}
          </span>
        </div>

        <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.9] tracking-[0.02em] uppercase text-ink">
          {entry.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-masthead italic font-semibold text-lg sm:text-xl text-stamp">
            {entry.institution}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-ash">
            <MapPin size={12} />
            {entry.location}
          </span>
        </div>

        {/* Mobile score pill */}
        <div className="sm:hidden mt-3 inline-flex items-center gap-1.5 border border-stamp text-stamp bg-paper px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em]">
          <span className="w-1.5 h-1.5 rounded-full bg-stamp" />
          {entry.score}
        </div>

        {/* Ink rule drawing left to right */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="origin-left h-[1px] bg-ink/25 my-5"
        />

        <ul className="space-y-3">
          {entry.highlights.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.12 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3 font-grotesk text-[15px] sm:text-base leading-[1.6] text-ink/90"
            >
              <span className="font-mono text-[10px] font-bold text-stamp mt-1.5 shrink-0">
                [{String(i + 1).padStart(2, '0')}]
              </span>
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Corner blueprint crop ticks */}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-stamp/70" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-stamp/70" />
    </motion.article>
  );
};

/** Mobile-only scroll-driven sticky overlap deck card for Education & Experience */
const MobileEduOverlapCard: React.FC<{
  entry: EducationEntry;
  index: number;
  total: number;
  progress: MotionValue<number>;
}> = ({ entry, index, total, progress }) => {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const start = total > 1 ? index / total : 0;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [start, Math.min(1, start + 0.35), 1],
    [0, 0.12, total - 1 === index ? 0 : 0.22]
  );
  const stickyTopPx = 74 + index * 14;

  return (
    <div
      className="sticky"
      style={{ top: `${stickyTopPx}px`, zIndex: 10 + index }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="relative will-change-transform"
      >
        <article className="relative bg-paper border-2 border-ink shadow-[8px_8px_0_#0b0b0b] overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-ink text-paper border-b-2 border-stamp font-mono text-[10px] font-bold tracking-[0.18em]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-stamp shrink-0" />
              ENTRY {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="text-[9px] truncate">{entry.period}</span>
          </div>

          <div className="p-5">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="border border-ink/50 bg-newsprint px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.18em] text-ink">
                {entry.stamp}
              </span>
              <span className="border border-stamp text-stamp bg-paper px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em]">
                {entry.score}
              </span>
            </div>

            <h3 className="font-display text-[1.95rem] leading-[0.9] uppercase text-ink">
              {entry.title}
            </h3>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span className="font-masthead italic font-semibold text-base text-stamp">
                {entry.institution}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.12em] text-ash">
                <MapPin size={11} />
                {entry.location}
              </span>
            </div>

            <div className="h-[1px] bg-ink/25 my-4" />

            <ul className="space-y-2.5">
              {entry.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 font-grotesk text-sm leading-[1.55] text-ink/90"
                >
                  <span className="font-mono text-[10px] font-bold text-stamp mt-1 shrink-0">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-ink"
        />
      </motion.div>
    </div>
  );
};

export const EducationSection: React.FC = () => {
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileEduStackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });
  const { scrollYProgress: mobileEduProgress } = useScroll({
    target: mobileEduStackRef,
    offset: ['start start', 'end end'],
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    mouseY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeEntry = EDUCATION_TIMELINE[activeIndex];

  return (
    <section
      id="education"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative scroll-mt-16 md:scroll-mt-20 bg-paper text-ink border-b-2 border-ink overflow-x-clip"
    >
      {/* Top Editorial Masthead Strip */}
      <div className="relative z-20 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 pt-14 md:pt-20 pb-6 border-b-2 border-ink">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.26em] text-stamp font-bold mb-2 flex items-center gap-2">
              <GraduationCap size={15} />
              <ScrambleText text="SECTION 03 // EXPERIENCE, EDUCATION & CERTS" />
            </div>
            <PressReveal direction="mask">
              <h2
                aria-label="Experience and Education"
                className="font-display text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.86] uppercase tracking-[0.01em] text-ink"
              >
                <span aria-hidden="true">
                  EXP &amp;{' '}
                  <span
                    className="font-masthead italic font-black lowercase tracking-[-0.02em] text-stamp"
                    style={{ fontSize: '0.94em' }}
                  >
                    education
                  </span>
                </span>
              </h2>
            </PressReveal>
          </div>

          <div className="font-mono text-[10px] tracking-[0.2em] text-ash md:text-right flex flex-wrap md:flex-col gap-x-4 gap-y-1">
            <span className="font-bold text-ink">CHRONOLOGY // 2023 — 2027</span>
            <span>SCROLL TO EXPLORE ALL {EDUCATION_TIMELINE.length} RECORDS</span>
          </div>
        </div>
      </div>

      {/* Scroll Track wrapping the STICKY Background Collage + Scrolling Milestone Cards */}
      <div ref={scrollTrackRef} className="relative w-full">
        {/* Sticky living neo-classical poster background */}
        <StickyCollageBackdrop
          scrollProgress={scrollYProgress}
          activeEntry={activeEntry}
          activeIndex={activeIndex}
          mouseX={mouseX}
          mouseY={mouseY}
        />

        {/* Foreground Scrollable Cards — Mobile uses Sticky Overlap Deck, Desktop uses Parallax Scroll alongside Sticky Collage */}
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 pt-44 sm:pt-56 pb-24 lg:py-20">
          {/* MOBILE & TABLET (< 1024px): Scroll-Driven Sticky Overlap Card Deck */}
          <div className="lg:hidden">
            <div className="mb-4 flex items-center justify-between font-mono text-[9px] font-bold tracking-[0.2em] text-ink/80 bg-paper/90 px-2.5 py-1 border border-ink/20 uppercase">
              <span>SCROLL TO STACK RECORDS</span>
              <span className="text-stamp">{EDUCATION_TIMELINE.length} FILES</span>
            </div>
            <div ref={mobileEduStackRef} className="relative flex flex-col gap-10 pb-8">
              {EDUCATION_TIMELINE.map((entry, idx) => (
                <MobileEduOverlapCard
                  key={`mobile-${entry.id}`}
                  entry={entry}
                  index={idx}
                  total={EDUCATION_TIMELINE.length}
                  progress={mobileEduProgress}
                />
              ))}
            </div>
          </div>

          {/* DESKTOP (>= 1024px): Scrolling Cards alongside Sticky Neo-Classical Collage */}
          <div className="hidden lg:block lg:ml-[48%] lg:w-[50%] space-y-24">
            {EDUCATION_TIMELINE.map((entry, idx) => (
              <ScrollMilestoneCard
                key={entry.id}
                entry={entry}
                index={idx}
                isActive={idx === activeIndex}
                onEnterView={setActiveIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
