import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/portfolioData';
import { BarcodeSVG, ProjectVisual } from './EditorialArt';
import { PressReveal, ScrambleText, TiltCard } from './Reveal';

const CATEGORIES = ['ALL', 'FULL-STACK', 'AI / DATA'] as const;

const REAL_ARTWORK: Record<string, string> = {
  'crossq-institute': '/assets/project-crossq.png',
  'carbon-x-planet': '/assets/project-carbonx.png',
  studynotion: '/assets/project-studynotion.png',
  tracktoken: '/assets/project-tracktoken.png',
};

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headingX = useTransform(scrollYProgress, [0, 1], ['-2%', '3%']);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const filtered =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-paper text-ink py-20 md:py-28 px-4 md:px-8 border-b-2 border-ink overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Section Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-4 border-ink pb-6 mb-10">
          <div>
            <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-stamp" />
              <ScrambleText text="SECTION 02 // SELECTED CASE FILES" />
            </div>
            <motion.div style={{ x: headingX }}>
              <PressReveal direction="mask">
                <h2 className="font-display text-[clamp(3.2rem,8.5vw,7.4rem)] leading-[0.84] tracking-[0.01em] uppercase">
                  PROJECT <span className="text-stroke-stamp">ARCHIVE</span>
                </h2>
              </PressReveal>
            </motion.div>
          </div>

          {/* Brutalist Filter Tabs with smooth sliding layoutId active highlight */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  data-cursor="FILTER"
                  className={`relative px-4 py-2 border-2 border-ink font-mono text-[11px] font-bold tracking-[0.16em] transition-colors ${
                    active ? 'text-paper border-stamp shadow-[3px_3px_0_#0b0b0b]' : 'bg-paper text-ink hover:bg-ink hover:text-paper'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-stamp -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Broadsheet 2x2 Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isHovered = hoveredId === project.id;
              const artworkSrc = REAL_ARTWORK[project.id];
              const isOddLast = filtered.length % 2 === 1 && idx === filtered.length - 1;

              return (
                <TiltCard
                  key={project.id}
                  className={`h-full ${isOddLast ? 'lg:col-span-2' : ''}`}
                  maxTilt={isOddLast ? 2.2 : 3.8}
                >
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelected(project)}
                    data-cursor="INSPECT"
                    className={`h-full group cursor-pointer border-2 border-ink bg-paper shadow-[8px_8px_0_#0b0b0b] hover:shadow-[12px_12px_0_#c81e1e] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between glitch-hover`}
                  >
                  {/* Top dossier bar */}
                  <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2 bg-ink text-paper font-mono text-[10px] font-bold tracking-[0.2em]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-stamp" />
                      <span>{project.issue}</span>
                    </div>
                    <span>
                      {project.category} // {project.year}
                    </span>
                  </div>

                  <div className={`flex-1 flex flex-col ${isOddLast ? 'lg:grid lg:grid-cols-12' : ''}`}>
                    {/* Artwork / Live Canvas preview */}
                    <div
                      className={`relative overflow-hidden bg-obsidian ${
                        isOddLast
                          ? 'aspect-[16/9] border-b-2 lg:border-b-0 lg:border-r-2 border-ink lg:col-span-6 lg:aspect-auto lg:min-h-[320px]'
                          : 'aspect-[16/9] border-b-2 border-ink'
                      }`}
                    >
                      {artworkSrc ? (
                        <>
                          <img
                            src={artworkSrc}
                            alt={`${project.title} hero section`}
                            className="w-full h-full object-cover object-top grayscale-[85%] contrast-[1.06] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03] transition-all duration-500"
                          />
                          <div className="pointer-events-none absolute inset-0 halftone-dots opacity-15 group-hover:opacity-0 transition-opacity duration-500" />
                        </>
                      ) : (
                        <ProjectVisual id={project.id} hovered={isHovered} />
                      )}

                      {/* Floating stamp overlay only for live canvas telemetry */}
                      {!artworkSrc && (
                        <div className="absolute top-3 right-3 bg-paper text-ink border-2 border-ink px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.2em] flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-stamp" />
                          LIVE TELEMETRY
                        </div>
                      )}
                    </div>

                    {/* Editorial Card Body */}
                    <div
                      className={`p-5 md:p-6 flex-1 flex flex-col justify-between gap-5 ${
                        isOddLast ? 'lg:col-span-6 lg:p-8' : ''
                      }`}
                    >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-display text-4xl md:text-5xl leading-[0.88] tracking-[0.01em] uppercase group-hover:text-stamp transition-colors">
                          {project.title}
                        </h3>
                        <span className="w-10 h-10 shrink-0 border-2 border-ink flex items-center justify-center group-hover:bg-stamp group-hover:border-stamp group-hover:text-paper transition-colors">
                          <ArrowUpRight
                            size={20}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>

                      <p className="font-masthead italic text-base text-ink/80 mb-3">
                        {project.subtitle}
                      </p>

                      <p className="font-grotesk text-sm leading-relaxed text-ink/85">
                        {project.summary}
                      </p>
                    </div>

                    {/* Metrics mini-grid */}
                    <div className="grid grid-cols-3 border-y border-ink divide-x divide-ink bg-newsprint/70">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="p-2.5">
                          <div className="font-display text-lg md:text-xl leading-none">
                            {m.value}
                          </div>
                          <div className="font-mono text-[8px] tracking-[0.14em] text-ash mt-1">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Stack tags & barcode */}
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <BarcodeSVG
                        seed={project.id.toUpperCase()}
                        height={20}
                        className="w-16 h-5 hidden sm:block shrink-0"
                      />
                    </div>
                  </div>
                  </div>
                  </motion.article>
                </TiltCard>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Full Case-Study Dossier Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-obsidian/85 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-paper text-ink border-4 border-ink shadow-[14px_14px_0_#f0ede6] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
            >
              {/* Modal top bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between bg-ink text-paper px-5 py-3 border-b-2 border-paper/20">
                <div className="font-mono text-[11px] font-bold tracking-[0.2em]">
                  {selected.issue} // {selected.category} // {selected.year}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study modal"
                  className="p-1 border border-paper/50 hover:bg-paper hover:text-ink transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal hero visual */}
              <div className="relative aspect-[16/9] bg-obsidian border-b-2 border-ink overflow-hidden">
                {REAL_ARTWORK[selected.id] ? (
                  <img
                    src={REAL_ARTWORK[selected.id]}
                    alt={`${selected.title} hero section`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <ProjectVisual id={selected.id} hovered />
                )}
              </div>

              {/* Modal content */}
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.22em] text-ash uppercase mb-1">
                    ROLE: {selected.role}
                  </div>
                  <h3 className="font-display text-5xl md:text-6xl leading-[0.88] uppercase">
                    {selected.title}
                  </h3>
                  <p className="font-masthead italic text-lg text-ink/80 mt-2">
                    {selected.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-3 border-2 border-ink divide-x-2 divide-ink bg-newsprint">
                  {selected.metrics.map((m, idx) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.06, duration: 0.35 }}
                      className="p-4"
                    >
                      <div className="font-display text-2xl md:text-3xl">{m.value}</div>
                      <div className="font-mono text-[9px] tracking-[0.16em] text-ash mt-1">
                        {m.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-[10px] font-bold tracking-[0.22em] border-b border-ink pb-1">
                    ARCHITECTURE &amp; EXECUTION BRIEF
                  </div>
                  <p className="font-masthead text-base leading-[1.78] text-ink/90">
                    {selected.story}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-ink text-paper px-3 py-1 font-mono text-[11px] font-bold tracking-[0.1em] uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-ink">
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-ink bg-ink text-paper px-5 py-2.5 font-mono text-xs font-bold tracking-[0.16em] hover:bg-paper hover:text-ink transition-colors"
                  >
                    <Github size={15} />
                    SOURCE REPO
                  </a>
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-ink bg-paper text-ink px-5 py-2.5 font-mono text-xs font-bold tracking-[0.16em] hover:bg-stamp hover:text-paper hover:border-stamp transition-colors"
                    >
                      <ExternalLink size={15} />
                      LIVE SITE
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
