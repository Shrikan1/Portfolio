import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { PressReveal, ScrambleText } from './Reveal';

export const EducationSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const beadTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="education"
      className="relative bg-obsidian text-paper dark-grain py-20 md:py-28 px-4 md:px-8 border-b-2 border-paper/20"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-paper/30 pb-6 mb-14">
          <div>
            <div className="font-mono text-[10px] tracking-[0.26em] text-stamp mb-2 flex items-center gap-2 font-bold">
              <GraduationCap size={14} />
              <ScrambleText text="SECTION 04 // EXPERIENCE, EDUCATION & CERTS" />
            </div>
            <PressReveal direction="mask">
              <h2
                aria-label="Experience and Education"
                className="font-display text-[clamp(3.2rem,8.5vw,7.4rem)] leading-[0.84] uppercase"
              >
                <span aria-hidden="true">
                  EXP &amp; <span className="text-stroke-stamp">EDUCATION</span>
                </span>
              </h2>
            </PressReveal>
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-paper/65 md:text-right">
            <div>CHRONOLOGY // 2023 — 2027</div>
            <div>MAHARASHTRA, INDIA</div>
          </div>
        </div>

        {/* Scroll-Scrubbed Spine Timeline */}
        <div ref={containerRef} className="relative pl-8 md:pl-14">
          {/* Background spine line */}
          <div className="absolute left-2.5 md:left-5 top-0 bottom-0 w-[2px] bg-paper/20" />
          {/* Animated active crimson spine line */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.5 md:left-5 top-0 bottom-0 w-[3px] bg-stamp origin-top"
          />
          {/* Traveling glowing bead pinned to scroll spine tip */}
          <motion.span
            style={{ top: beadTop }}
            aria-hidden="true"
            className="pointer-events-none absolute left-[5px] md:left-[15px] w-3 h-3 -translate-y-1/2 rounded-full bg-stamp shadow-[0_0_16px_rgba(200,30,30,0.9)]"
          />

          <div className="space-y-10 md:space-y-14">
            {EDUCATION_TIMELINE.map((entry, idx) => (
              <PressReveal
                key={entry.id}
                delay={idx * 0.08}
                direction={idx % 2 === 0 ? 'left' : 'right'}
              >
                <article className="relative border-2 border-paper/35 bg-charcoal p-6 md:p-8 hover:border-stamp hover:translate-x-1.5 hover:shadow-[-6px_6px_0_#c81e1e] transition-all duration-300 group">
                  {/* Node marker on spine */}
                  <span className="absolute -left-[29px] md:-left-[43px] top-8 w-4 h-4 bg-obsidian border-2 border-paper group-hover:bg-stamp group-hover:border-stamp transition-colors" />

                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-paper/20 pb-5 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="bg-stamp text-paper px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.2em]">
                          {entry.period}
                        </span>
                        <span className="border border-paper/50 px-2 py-0.5 font-mono text-[9px] tracking-[0.2em] text-paper/80">
                          {entry.stamp}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl md:text-5xl leading-[0.9] tracking-[0.02em] uppercase">
                        {entry.title}
                      </h3>
                      <div className="mt-2 font-masthead italic text-lg text-paper/85">
                        {entry.institution}
                      </div>
                    </div>

                    <div className="lg:text-right shrink-0 space-y-1.5">
                      <div className="inline-block border-2 border-paper px-3 py-1 font-mono text-xs font-bold tracking-[0.16em]">
                        {entry.score}
                      </div>
                      <div className="flex lg:justify-end items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-paper/60">
                        <MapPin size={12} />
                        {entry.location}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {entry.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 font-grotesk text-sm md:text-[15px] leading-relaxed text-paper/85"
                      >
                        <span className="font-mono text-[10px] text-paper/50 mt-1 shrink-0">
                          [{String(i + 1).padStart(2, '0')}]
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </PressReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
