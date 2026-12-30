import React, { useRef, useState } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { STACK_CATEGORIES } from '../data/portfolioData';
import { BarcodeSVG } from './EditorialArt';
import { PressReveal, ScrambleText } from './Reveal';

const CARD_STYLES = [
  {
    tapeLabel: '01 · CORE',
    surface: 'bg-[#f6f3ec] border-2 border-ink torn-paper-card',
    headerBg: 'bg-[#141413] text-[#efeae0]',
    tilt: '-rotate-[0.8deg]',
    tapePos: '-top-3 left-6 -rotate-2',
    notch: false,
  },
  {
    tapeLabel: '02 · UI & MOTION',
    surface: 'bg-[#e3dac6] border border-ink/50 ticket-notch-mask',
    headerBg: 'bg-stamp text-paper',
    tilt: 'rotate-[0.7deg]',
    tapePos: '-top-3 right-6 rotate-2',
    notch: true,
  },
  {
    tapeLabel: '03 · SYSTEMS',
    surface: 'bg-[#f6f3ec] border-2 border-ink torn-paper-card',
    headerBg: 'bg-[#141413] text-[#efeae0]',
    tilt: '-rotate-[0.5deg]',
    tapePos: '-top-3 left-8 rotate-1',
    notch: false,
  },
];

/** 4-point vintage zine star mark */
const ZineStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
  </svg>
);

/** Mobile-only scroll-driven sticky overlap wrapper for each tech stack card */
const MobileOverlapStackCard: React.FC<{
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}> = ({ index, total, progress, children }) => {
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const start = total > 1 ? index / total : 0;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [start, Math.min(1, start + 0.35), 1],
    [0, 0.12, total - 1 === index ? 0 : 0.2]
  );
  const stickyTopPx = 74 + index * 16;

  return (
    <div
      className="sticky"
      style={{ top: `${stickyTopPx}px`, zIndex: 10 + index }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="relative will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-ink"
        />
      </motion.div>
    </div>
  );
};

export const TechStackSection: React.FC = () => {
  const defaultItem = STACK_CATEGORIES[0].items[0];
  const [selected, setSelected] = useState({
    category: STACK_CATEGORIES[0].name,
    categoryIndex: 0,
    name: defaultItem.name,
    note: defaultItem.note,
    level: defaultItem.level,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const mobileStackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const { scrollYProgress: mobileStackProgress } = useScroll({
    target: mobileStackRef,
    offset: ['start start', 'end end'],
  });

  const titleX = useTransform(scrollYProgress, [0, 1], ['0.8%', '-1.2%']);
  const checkerY = useTransform(scrollYProgress, [0, 1], [28, -32]);
  const mountainY = useTransform(scrollYProgress, [0, 1], [-18, 28]);
  // Desktop staggered card scroll depth
  const col0Y = useTransform(scrollYProgress, [0, 0.5, 1], [36, 0, -24]);
  const col1Y = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, 16]);
  const col2Y = useTransform(scrollYProgress, [0, 0.5, 1], [48, 0, -32]);
  const desktopCardYs = [col0Y, col1Y, col2Y];

  const totalTools = STACK_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative bg-[#efeae0] text-ink py-14 md:py-20 px-4 sm:px-6 md:px-10 border-b-2 border-ink overflow-x-clip"
    >
      {/* Subtle vintage paper fiber grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 220 220\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'p\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.82\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23p)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Subtle decorative checkerboard patch tucked along left edge */}
      <motion.div
        aria-hidden="true"
        style={{ y: checkerY }}
        className="pointer-events-none hidden lg:block absolute left-0 bottom-20 w-24 h-44 zine-checker opacity-[0.75]"
      />

      {/* Subtle halftone mountain collage scrap peeking clear of header text */}
      <motion.div
        aria-hidden="true"
        style={{ y: mountainY }}
        className="pointer-events-none hidden lg:block absolute right-[13%] top-[148px] w-28 h-[72px] bg-[#cfc7b8] border border-ink/20 rotate-6 overflow-hidden opacity-70"
      >
        <svg viewBox="0 0 180 120" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="120" fill="#d8d1c3" />
          <polygon points="0,120 55,42 98,92 128,58 180,120" fill="#2c2a27" opacity="0.85" />
          <polygon points="55,42 74,78 44,82" fill="#efeae0" opacity="0.55" />
        </svg>
        <div className="absolute inset-0 halftone-dots opacity-40" />
      </motion.div>

      {/* Subtle curving analog wire sweeping cleanly below header */}
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-[125px] left-0 w-[260px] h-auto z-0 opacity-85"
      >
        <path
          d="M -10 20 C 70 40, 120 90, 165 160"
          stroke="#121211"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M -10 42 C 55 75, 85 115, 102 165"
          stroke="#121211"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10 max-w-[1340px] mx-auto">
        {/* TOP REGISTRATION BAR */}
        <div className="flex items-start justify-between gap-4 mb-4 md:mb-6">
          <div className="font-mono text-[9px] leading-[1.55] tracking-[0.22em] text-ink/65 uppercase">
            <div className="text-stamp font-bold flex items-center gap-1.5 mb-0.5">
              <span className="w-3 h-[1.5px] bg-stamp" />
              <ScrambleText text="SECTION 02 // TECHNICAL STACK" />
            </div>
            <div>{totalTools} PRODUCTION TOOLS</div>
          </div>

          <div className="flex flex-col items-center gap-1.5 shrink-0">
            <ZineStar className="w-4 h-4 text-ink" />
            <span className="w-px h-4 bg-ink/30" />
          </div>

          <div className="font-mono text-[9px] leading-[1.55] tracking-[0.22em] text-ink/65 uppercase text-right hidden sm:block">
            <div>HOVER OR TAP</div>
            <div>ANY SKILL FOR DETAILS</div>
          </div>
        </div>

        {/* CRYSTAL-CLEAR DISTRESSED ZINE HEADLINE */}
        <div className="text-center mb-10 md:mb-12">
          <motion.div style={{ x: titleX }}>
            <PressReveal direction="up">
              <h2
                className="font-display distressed-stamp-text text-[clamp(3.6rem,11vw,8.2rem)] leading-[0.86] tracking-[0.02em] uppercase select-none"
                aria-label="TECH STACK"
              >
                TECH STACK
              </h2>
            </PressReveal>
          </motion.div>
          <p className="mt-2.5 md:mt-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] sm:tracking-[0.36em] text-ink/80 uppercase">
            LANGUAGES &middot; FRONTEND &amp; ML &middot; BACKEND &amp; DEVOPS
          </p>
        </div>

        {/* MOBILE & TABLET (< 1024px): Scroll-Driven Sticky Overlap Card Deck */}
        <div className="lg:hidden">
          <div className="mb-4 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] text-ash uppercase">
            <span>SCROLL TO STACK SKILLS</span>
            <span className="text-stamp font-bold">{STACK_CATEGORIES.length} CARDS</span>
          </div>
          <div ref={mobileStackRef} className="relative flex flex-col gap-10 pb-8">
            {STACK_CATEGORIES.map((cat, catIdx) => {
              const style = CARD_STYLES[catIdx] ?? CARD_STYLES[0];
              return (
                <MobileOverlapStackCard
                  key={`mobile-${cat.code}`}
                  index={catIdx}
                  total={STACK_CATEGORIES.length}
                  progress={mobileStackProgress}
                >
                  <div className="relative flex flex-col">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute z-20 bg-[#dcd2bc] border border-ink/25 px-3 py-1 torn-tape font-mono text-[8.5px] font-bold tracking-[0.18em] text-ink uppercase shadow-[2px_3px_0_rgba(11,11,11,0.14)] ${style.tapePos}`}
                    >
                      {style.tapeLabel}
                    </span>

                    <div className="relative flex flex-col flex-1 drop-shadow-[6px_7px_0_rgba(11,11,11,0.88)]">
                      <div className={`flex flex-col flex-1 overflow-hidden ${style.surface}`}>
                        <div className={`px-5 pt-6 pb-3.5 border-b-2 border-ink ${style.headerBg}`}>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-2xl leading-none tracking-[0.02em] uppercase">
                              {cat.name}
                            </h3>
                            <span className="font-mono text-[9px] tracking-[0.16em] opacity-80 shrink-0">
                              {cat.items.length} SKILLS
                            </span>
                          </div>
                          <p className="font-grotesk text-xs leading-snug opacity-80 mt-1.5">
                            {cat.description}
                          </p>
                        </div>

                        <ul className="flex-1 divide-y divide-dashed divide-ink/25 px-4 py-1.5">
                          {cat.items.map((tech) => (
                            <li key={tech.name} className="py-2.5">
                              <div className="flex items-baseline justify-between gap-3">
                                <span className="font-display text-lg leading-none uppercase tracking-[0.01em] text-ink">
                                  {tech.name}
                                </span>
                                <span className="font-mono text-[10px] font-bold tabular-nums shrink-0 text-ink/70">
                                  {tech.level}%
                                </span>
                              </div>
                              <div className="mt-1.5 h-[4px] w-full bg-ink/[0.12] overflow-hidden">
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true, amount: 'some' }}
                                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                  className="h-full origin-left bg-ink"
                                  style={{ width: `${tech.level}%` }}
                                />
                              </div>
                              <p className="mt-1 font-grotesk text-[11px] leading-snug text-ink/70">
                                {tech.note}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </MobileOverlapStackCard>
              );
            })}
          </div>
        </div>

        {/* DESKTOP (>= 1024px): 3-Column Grid with Scroll-Driven Depth Parallax */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
          {STACK_CATEGORIES.map((cat, catIdx) => {
            const style = CARD_STYLES[catIdx] ?? CARD_STYLES[0];
            return (
              <motion.div
                key={cat.code}
                style={{ y: desktopCardYs[catIdx] }}
                className="relative flex flex-col"
              >
              <PressReveal delay={catIdx * 0.08} className="relative flex flex-col flex-1">
                {/* Torn masking-tape index sticker floating on top edge */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-20 bg-[#dcd2bc] border border-ink/25 px-3 py-1 torn-tape font-mono text-[8.5px] font-bold tracking-[0.18em] text-ink uppercase shadow-[2px_3px_0_rgba(11,11,11,0.14)] ${style.tapePos}`}
                >
                  {style.tapeLabel}
                </span>

                <div
                  className={`group/card relative flex flex-col flex-1 transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 drop-shadow-[6px_7px_0_rgba(11,11,11,0.88)] hover:drop-shadow-[9px_11px_0_rgba(200,30,30,0.92)] ${style.tilt}`}
                >
                  <div className={`flex flex-col flex-1 overflow-hidden ${style.surface}`}>
                    {/* Category Header Band */}
                    <div className={`px-5 pt-6 pb-3.5 border-b-2 border-ink ${style.headerBg}`}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl sm:text-[1.65rem] leading-none tracking-[0.02em] uppercase">
                          {cat.name}
                        </h3>
                        <span className="font-mono text-[9px] tracking-[0.16em] opacity-80 shrink-0">
                          {cat.items.length} SKILLS
                        </span>
                      </div>
                      <p className="font-grotesk text-xs leading-snug opacity-80 mt-1.5">
                        {cat.description}
                      </p>
                    </div>

                    {/* All Skills Listed Clearly */}
                    <ul className="flex-1 divide-y divide-dashed divide-ink/25 px-4 sm:px-5 py-1.5">
                      {cat.items.map((tech) => {
                        const isSelected = selected.name === tech.name;
                        return (
                          <li key={tech.name}>
                            <button
                              type="button"
                              onMouseEnter={() =>
                                setSelected({
                                  category: cat.name,
                                  categoryIndex: catIdx,
                                  name: tech.name,
                                  note: tech.note,
                                  level: tech.level,
                                })
                              }
                              onFocus={() =>
                                setSelected({
                                  category: cat.name,
                                  categoryIndex: catIdx,
                                  name: tech.name,
                                  note: tech.note,
                                  level: tech.level,
                                })
                              }
                              onClick={() =>
                                setSelected({
                                  category: cat.name,
                                  categoryIndex: catIdx,
                                  name: tech.name,
                                  note: tech.note,
                                  level: tech.level,
                                })
                              }
                              data-cursor="INFO"
                              className={`w-full text-left py-2.5 px-2 -mx-2 rounded-[2px] transition-colors focus:outline-none ${
                                isSelected
                                  ? style.notch
                                    ? 'bg-[#d4c8ae]'
                                    : 'bg-[#e6dfd1]'
                                  : 'hover:bg-ink/[0.04]'
                              }`}
                            >
                              <div className="flex items-baseline justify-between gap-3">
                                <span
                                  className={`font-display text-lg sm:text-[1.22rem] leading-none uppercase tracking-[0.01em] ${
                                    isSelected ? 'text-stamp' : 'text-ink'
                                  }`}
                                >
                                  {tech.name}
                                </span>
                                <span
                                  className={`font-mono text-[10px] font-bold tabular-nums shrink-0 ${
                                    isSelected ? 'text-stamp' : 'text-ink/70'
                                  }`}
                                >
                                  {tech.level}%
                                </span>
                              </div>

                              {/* Animated Scroll-Filled Proficiency Meter */}
                              <div className="mt-1.5 h-[4px] w-full bg-ink/[0.12] overflow-hidden">
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true, amount: 'some' }}
                                  transition={{
                                    duration: 0.72,
                                    delay: catIdx * 0.08 + 0.12,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className={`h-full origin-left transition-colors duration-300 ${
                                    isSelected ? 'bg-stamp' : 'bg-ink'
                                  }`}
                                  style={{ width: `${tech.level}%` }}
                                />
                              </div>

                              {/* Short Clear Description */}
                              <p className="mt-1 font-grotesk text-[11px] leading-snug text-ink/70">
                                {tech.note}
                              </p>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </PressReveal>
              </motion.div>
            );
          })}
        </div>

        {/* Zine Sign-off Scraps: Barcode + Torn Sticker + Circled Note */}
        <div className="mt-10 md:mt-12 flex items-center justify-end gap-5 px-1">
            <div className="flex items-center gap-2 shrink-0">
              <BarcodeSVG seed="STACK-FREQ-SD26" height={56} className="w-8 h-14 text-ink block" />
              <span className="font-mono text-[8px] tracking-[0.22em] text-ink/70 uppercase vertical-rl rotate-180">
                VOL. 04
              </span>
            </div>

            <div className="bg-[#e3d9c3] border border-ink/25 px-4 py-2 torn-tape -rotate-2 shadow-[3px_4px_0_rgba(11,11,11,0.12)] shrink-0">
              <p className="font-script text-xl leading-[0.95] text-ink whitespace-nowrap">
                less hype,
                <br />
                more craft
              </p>
            </div>

            <div className="hidden md:block px-4 py-2.5 rounded-[50%] border border-ink/50 rotate-3 text-center shrink-0">
              <span className="block font-script text-base leading-[1.02] text-ink/90 whitespace-nowrap">
                built to
                <br />
                last 2026
              </span>
            </div>
        </div>
      </div>
    </section>
  );
};
