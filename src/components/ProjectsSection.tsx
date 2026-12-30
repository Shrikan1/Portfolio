import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/portfolioData';
import { BarcodeSVG, ProjectVisual } from './EditorialArt';
import { PressReveal, ScrambleText } from './Reveal';

const CATEGORIES = ['ALL', 'FULL-STACK', 'AI / DATA'] as const;

const REAL_ARTWORK: Record<string, string> = {
  'crossq-institute': '/assets/project-crossq.png',
  'carbon-x-planet': '/assets/project-carbonx.png',
  studynotion: '/assets/project-studynotion.png',
  tracktoken: '/assets/project-tracktoken.png',
};

/** Concise 3-bullet highlights per project (reduces clutter — bullets + Live button only) */
const PROJECT_BULLETS: Record<string, string[]> = {
  'crossq-institute': [
    'Live learning platform serving ~100 users across 5–6 courses & daily quizzes',
    'Migrated Supabase to Neon PostgreSQL with 40 validated table schemas',
    'Cut ESLint errors 757 → 0; deployed on Linux VPS with Nginx & SSL',
  ],
  'carbon-x-planet': [
    'Carbon credit registry backend with 88 Postman-tested REST APIs',
    'Role-based access control (RBAC) across 4 user roles',
    'Solidity smart contracts paired with IPFS document verification',
  ],
  studynotion: [
    'Full-stack MERN LMS with course publishing & student enrollment',
    'JWT role-based authentication for instructors & students',
    'Redux Toolkit state management & Cloudinary media uploads',
  ],
  tracktoken: [
    'Compares LLM API costs across 6 providers with no login required',
    'Estimates prompt-caching & batch savings for up to 10 workloads',
    'Generates shareable cost-optimization report links',
  ],
};

/** Thin crimson editorial crosshair echoing the registration marks in project_section.jpg */
const RegCrosshair: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <line x1="8" y1="0" x2="8" y2="16" stroke="#c81e1e" strokeWidth="1" />
    <line x1="0" y1="8" x2="16" y2="8" stroke="#c81e1e" strokeWidth="1" />
  </svg>
);

interface CoverSpreadProps {
  project: ProjectItem;
  index: number;
}

/**
 * Full-width editorial magazine cover spread inspired by Reference/project_section.jpg.
 * Giant crimson issue numeral bleeds across the seam between crisp serif masthead and artwork.
 */
const MagazineCoverSpread: React.FC<CoverSpreadProps> = ({ project, index }) => {
  const spreadRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ['start end', 'end start'],
  });

  const isReversed = index % 2 === 1;
  const issueNum = String(index + 1).padStart(2, '0');
  const artworkSrc = REAL_ARTWORK[project.id];
  const bullets = PROJECT_BULLETS[project.id] ?? [project.summary];

  // Scroll-driven depth shear: crimson numeral slides smoothly across the cover seam
  const numeralX = useTransform(
    scrollYProgress,
    [0, 1],
    isReversed ? [24, -24] : [-24, 24]
  );
  const imageY = useTransform(scrollYProgress, [0, 1], [6, -6]);

  return (
    <motion.article
      ref={spreadRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border-t-2 border-ink pt-8 md:pt-12 pb-10 md:pb-14"
    >
      {/* Razor-sharp crimson registration hairline slicing behind the magazine spread seam */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none hidden lg:block absolute top-[52%] inset-x-0 h-[1.5px] bg-stamp/70 z-0 ${
          isReversed ? 'origin-right' : 'origin-left'
        }`}
      />
      <RegCrosshair
        className={`pointer-events-none hidden lg:block absolute top-[calc(52%-8px)] w-4 h-4 z-0 ${
          isReversed ? 'left-0' : 'right-0'
        }`}
      />

      {/* Giant vibrant crimson issue numeral overlapping the upper corner of the artwork plate */}
      <motion.span
        aria-hidden="true"
        style={{ x: numeralX }}
        whileHover={{ rotate: isReversed ? -4 : 4, scale: 1.05 }}
        className={`pointer-events-none select-none hidden lg:block absolute top-4 z-30 font-display text-[clamp(7rem,11vw,10.5rem)] leading-[0.8] text-stamp tracking-[-0.04em] drop-shadow-[0_6px_18px_rgba(11,11,11,0.28)] transition-transform duration-300 group-hover:scale-105 ${
          isReversed ? 'left-[48%] group-hover:-rotate-2' : 'right-[48%] group-hover:rotate-2'
        }`}
      >
        {issueNum}
      </motion.span>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* EDITORIAL TYPOGRAPHY COLUMN (bullets + LIVE button only) */}
        <div
          className={`relative z-20 flex flex-col justify-between gap-5 lg:col-span-5 ${
            isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
          }`}
        >
          {/* Top micro masthead + barcode (echoing K.F. FOCUS & magazine barcode) */}
          <div className="flex items-start justify-between gap-4 border-b border-ink/25 pb-3">
            <div className="font-mono text-[10px] font-bold tracking-[0.22em] text-ink/75 uppercase">
              <div>
                ISSUE {issueNum} // {project.year}
              </div>
              <div className="text-stamp mt-0.5">{project.category}</div>
            </div>
            <BarcodeSVG
              seed={project.id.toUpperCase()}
              height={22}
              className="w-16 h-5 text-ink/85 shrink-0"
            />
          </div>

          {/* High-contrast classical serif cover headline */}
          <div>
            <h3 className="font-masthead font-black text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[0.9] tracking-[-0.02em] uppercase text-ink group-hover:text-stamp transition-colors duration-300">
              {project.title}
            </h3>
            <div className="mt-2 font-mono text-[10px] font-bold tracking-[0.24em] text-stamp uppercase">
              CHAPTER {issueNum} : {project.role}
            </div>
          </div>

          {/* ONLY clean, concise bullet points */}
          <ul className="space-y-2.5 pt-1">
            {bullets.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: isReversed ? 12 : -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  delay: 0.14 + i * 0.06,
                  duration: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3 font-grotesk text-[14.5px] sm:text-[15px] leading-[1.52] text-ink/90"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 bg-stamp mt-2 shrink-0"
                />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>

          {/* Single crisp LIVE button */}
          <div className="pt-2">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: -2, y: -2 }}
                whileTap={{ scale: 0.96 }}
                data-cursor="LIVE"
                className="group/btn inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-2.5 bg-ink text-paper border-2 border-ink font-mono text-xs font-bold tracking-[0.2em] uppercase shadow-[5px_5px_0_#c81e1e] hover:bg-stamp hover:border-stamp hover:shadow-[5px_5px_0_#0b0b0b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stamp focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <span>LIVE</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </motion.a>
            )}
          </div>
        </div>

        {/* FULL-BLEED FRAMED ARTWORK PLATE */}
        <div
          className={`relative z-10 lg:col-span-7 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Mobile oversized crimson issue number tucked above the plate edge */}
          <span
            aria-hidden="true"
            className="lg:hidden block font-display text-6xl leading-[0.72] text-stamp/90 -mb-5 ml-2 relative z-20 select-none"
          >
            {issueNum}
          </span>

          <motion.a
            href={project.liveUrl || undefined}
            target={project.liveUrl ? '_blank' : undefined}
            rel={project.liveUrl ? 'noreferrer' : undefined}
            aria-label={`Open live site for ${project.title}`}
            data-cursor="VISIT"
            initial={{ clipPath: isReversed ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="block relative overflow-hidden border-2 border-ink bg-obsidian aspect-[16/9] shadow-[10px_10px_0_#0b0b0b] group-hover:shadow-[12px_12px_0_#c81e1e] transition-shadow duration-300"
          >
            <motion.div
              style={{ y: imageY }}
              className="w-full h-full relative"
            >
              {artworkSrc ? (
                <>
                  <img
                    src={artworkSrc}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top max-lg:grayscale-0 lg:grayscale-[55%] lg:contrast-[1.06] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03] transition-all duration-500"
                  />
                  {/* Subtle editorial halftone film overlay clearing on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 halftone-dots opacity-0 lg:opacity-15 group-hover:opacity-0 transition-opacity duration-500"
                  />
                </>
              ) : (
                <ProjectVisual id={project.id} />
              )}
            </motion.div>

            {/* Subtle diagonal ink sheen sweep across artwork on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-paper/25 to-transparent skew-x-[-18deg]"
            />

            {/* Minimal corner registration brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-paper/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-stamp"
            />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>('ALL');
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headingX = useTransform(scrollYProgress, [0, 1], ['-1.5%', '2%']);

  const filtered =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-16 md:scroll-mt-20 bg-paper text-ink py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b-2 border-ink overflow-x-clip"
    >
      {/* Subtle paper grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 220 220\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.88\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Editorial Magazine Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div>
            <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-stamp" />
              <ScrambleText text="SECTION 01 // SELECTED CHAPTERS" />
            </div>
            <motion.div style={{ x: headingX }}>
              <PressReveal direction="mask">
                <h2 className="font-masthead font-black text-[clamp(3.2rem,8.4vw,7rem)] leading-[0.84] tracking-[-0.03em] uppercase text-ink">
                  PRO<span className="text-stamp">J</span>ECTS
                </h2>
              </PressReveal>
            </motion.div>
          </div>

          {/* Crisp underline filter tabs (44px+ touch targets) */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  data-cursor="FILTER"
                  className={`relative min-h-[44px] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.18em] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stamp ${
                    active ? 'text-paper' : 'text-ink/75 hover:text-ink border border-ink/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projCoverFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-stamp"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Alternating Editorial Cover Spreads */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {filtered.map((project, idx) => (
              <MagazineCoverSpread key={project.id} project={project} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
