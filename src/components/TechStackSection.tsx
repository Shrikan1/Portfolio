import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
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

/** Minimal SVG tape reel for the decorative cassette spotlight bar */
const MiniReel: React.FC<{ id: string }> = ({ id }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" aria-hidden="true">
    <circle cx="50" cy="50" r="36" fill="#24221f" stroke="#0b0b0a" strokeWidth="2" />
    <g className="animate-reel" style={{ transformOrigin: '50px 50px' }}>
      <circle cx="50" cy="50" r="21" fill="#e8e2d4" stroke="#0b0b0b" strokeWidth="2" />
      <circle cx="50" cy="50" r="14" fill="#181715" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <rect
          key={`${id}-${deg}`}
          x="48"
          y="34"
          width="4"
          height="7"
          rx="0.8"
          fill="#e8e2d4"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="5.5" fill="#0d0d0c" />
    </g>
  </svg>
);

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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], ['0.8%', '-1.2%']);

  const totalTools = STACK_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
  const activeSegments = Math.round((selected.level / 100) * 10);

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
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 bottom-20 w-24 h-44 zine-checker opacity-[0.75]"
      />

      {/* Subtle halftone mountain collage scrap peeking clear of header text */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-[13%] top-[148px] w-28 h-[72px] bg-[#cfc7b8] border border-ink/20 rotate-6 overflow-hidden opacity-70"
      >
        <svg viewBox="0 0 180 120" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
          <rect width="180" height="120" fill="#d8d1c3" />
          <polygon points="0,120 55,42 98,92 128,58 180,120" fill="#2c2a27" opacity="0.85" />
          <polygon points="55,42 74,78 44,82" fill="#efeae0" opacity="0.55" />
        </svg>
        <div className="absolute inset-0 halftone-dots opacity-40" />
      </div>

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
              <ScrambleText text="SECTION 03 // TECHNICAL STACK" />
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

        {/* ALL 3 SKILL CATEGORIES VISIBLE IMMEDIATELY (ZERO HIDDEN TABS!) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-6 items-stretch">
          {STACK_CATEGORIES.map((cat, catIdx) => {
            const style = CARD_STYLES[catIdx] ?? CARD_STYLES[0];
            return (
              <PressReveal key={cat.code} delay={catIdx * 0.08} className="relative flex flex-col">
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
                              <div className="mt-1.5 h-[4px] w-full bg-ink/12 overflow-hidden">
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
            );
          })}
        </div>

        {/* BOTTOM ANALOG CASSETTE SPOTLIGHT BAR — Ties Zine Theme Together Without Confusing Controls */}
        <div className="mt-10 md:mt-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
          {/* Vintage Mini Cassette Deck Displaying the Selected Skill */}
          <div className="relative flex-1 bg-gradient-to-br from-[#1f1d1b] via-[#141312] to-[#0b0b0a] text-[#efeae0] border-2 border-[#0a0a09] rounded-[10px] px-4 sm:px-6 py-4 shadow-[7px_8px_0_rgba(11,11,11,0.2)] flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            {/* Corner screws */}
            <span aria-hidden="true" className="hidden sm:block absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-[#3a3630]" />
            <span aria-hidden="true" className="hidden sm:block absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-[#3a3630]" />
            <span aria-hidden="true" className="hidden sm:block absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#3a3630]" />
            <span aria-hidden="true" className="hidden sm:block absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-[#3a3630]" />

            {/* Dual spinning mini tape reels */}
            <div className="flex items-center gap-3 shrink-0 bg-[#0d0c0b] border border-[#3a3630] rounded-[4px] px-3 py-2">
              <div className="w-10 h-10 sm:w-11 sm:h-11">
                <MiniReel id="spot-left" />
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11">
                <MiniReel id="spot-right" />
              </div>
            </div>

            {/* Selected Skill Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#d5cfc2]/75 uppercase">
                <span className="w-2 h-2 rounded-full bg-stamp shadow-[0_0_8px_rgba(200,30,30,0.9)] animate-pulse" />
                <span>SELECTED SKILL</span>
                <span className="text-[#d5cfc2]/35">&middot;</span>
                <span>{selected.category}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1"
                >
                  <span className="font-script text-2xl sm:text-3xl leading-none text-[#f4efe4]">
                    {selected.name}
                  </span>
                  <span className="font-grotesk text-xs sm:text-sm text-[#d5cfc2]/80">
                    {selected.note}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Proficiency VU Meter Readout */}
            <div className="sm:text-right shrink-0 w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#2e2b27]">
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#d5cfc2]/70 uppercase">
                PROFICIENCY
              </span>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-[2px]" aria-hidden="true">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-[4px] h-3 transition-colors ${
                        i < activeSegments
                          ? i >= 8
                            ? 'bg-stamp'
                            : 'bg-[#efeae0]'
                          : 'bg-[#312e2a]'
                      }`}
                    />
                  ))}
                </span>
                <span className="font-display text-2xl leading-none text-[#f4efe4] tabular-nums">
                  {selected.level}%
                </span>
              </div>
            </div>
          </div>

          {/* Right Zine Sign-off Scraps: Barcode + Torn Sticker + Circled Note */}
          <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 px-1">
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
      </div>
    </section>
  );
};
