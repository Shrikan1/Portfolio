import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DEVELOPER, PRESS_STATS } from '../data/portfolioData';
import { AboutPressSketch, AdvisoryBadge, BarcodeSVG } from './EditorialArt';
import { CountUpText, PressReveal, ScrambleText, ScrollRule, TiltCard } from './Reveal';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-newsprint text-ink py-14 md:py-20 px-4 md:px-8 border-b-2 border-ink"
    >
      <div className="max-w-[1380px] mx-auto border-2 border-ink bg-paper shadow-[10px_10px_0_#0b0b0b]">
        {/* Newspaper Masthead (directly inspired by THE METROPOLITAN DAILY PRESS) */}
        <div className="px-4 md:px-8 pt-6 pb-4">
          <ScrollRule className="rule-double-dark mb-3" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
            <div className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-ash">
              <div>VOL. 04 // NO. 26</div>
              <div>OPEN SOURCE EDITION</div>
            </div>

            <h2 className="font-masthead font-black text-3xl sm:text-5xl md:text-6xl tracking-[0.02em] leading-none uppercase text-ink">
              TODAY&apos;S NEWS
            </h2>

            <div className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-ash md:text-right">
              <div>EST. 2023 // VAIJAPUR, MH</div>
              <div>CGPA: 9.12 / 10</div>
            </div>
          </div>

          <ScrollRule className="rule-double-dark mt-3" />
          <div className="flex items-center justify-between py-1.5 font-mono text-[9px] md:text-[10px] tracking-[0.22em] font-bold uppercase border-b-2 border-ink">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-stamp" />
              SECTION A — ABOUT US &amp; DOSSIER
            </span>
            <span className="hidden sm:inline text-stamp">SPECIAL FEATURE // 2026</span>
            <span>PAGE 01</span>
          </div>
        </div>

        {/* Bold Front-Page Black Banner Headline */}
        <div className="px-4 md:px-8">
          <PressReveal direction="mask">
            <div className="bg-ink text-paper p-5 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] tracking-[0.28em] text-paper/70 mb-2">
                  <ScrambleText text="// EXCLUSIVE FRONT-PAGE PROFILE" />
                </div>
                <h3 className="font-display text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.88] tracking-[0.01em] uppercase">
                  CRAFTING SYSTEMS
                  <br />
                  THAT REFUSE TO FAIL
                </h3>
              </div>

              <div className="flex lg:flex-col items-center lg:items-end gap-4 shrink-0">
                <AdvisoryBadge
                  top="ENGINEER"
                  middle="VERIFIED"
                  bottom="SHIP TO PROD"
                  variant="light"
                />
                <span className="font-mono text-[9px] tracking-[0.2em] text-paper/65 hidden lg:block">
                  BYLINE: {DEVELOPER.name}
                </span>
              </div>
            </div>
          </PressReveal>

          <div className="bg-ink/95 text-paper border-t border-paper/25 px-4 md:px-6 py-2.5 font-masthead italic text-sm md:text-lg tracking-wide flex items-center justify-between gap-4">
            <span>
              &ldquo;Developer turns raw requirements into high-contrast digital architecture.&rdquo;
            </span>
            <span className="font-mono not-italic text-[9px] tracking-[0.2em] text-paper/70 shrink-0 hidden md:inline">
              CONT. BELOW ↓
            </span>
          </div>
        </div>

        {/* Multi-column Broadsheet Editorial Body */}
        <div className="px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Col 1: Lead Editorial Story with Drop Cap */}
          <PressReveal className="lg:col-span-4 space-y-4 lg:border-r lg:border-ink/35 lg:pr-6">
            <div className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase border-b border-ink pb-1">
              BY {DEVELOPER.fullName} — FULL STACK DEVELOPER
            </div>
            <p className="font-masthead text-[15px] leading-[1.72] text-ink/90 text-justify">
              <span className="float-left font-display text-6xl leading-[0.78] pr-2.5 pt-1 text-stamp">
                F
              </span>
              inal-year B.Tech student in Electronics and Computer Engineering at MIT
              Chhatrapati Sambhajinagar (CGPA: 9.12/10) with freelance full-stack
              development experience using React.js, Node.js, and PostgreSQL.
            </p>
            <p className="font-masthead text-[15px] leading-[1.72] text-ink/90 text-justify">
              Experienced in REST API development and Postman testing, database migration
              and integration, systematic debugging, Git &amp; GitHub workflows,
              and Linux VPS deployment with Nginx and SSL/HTTPS. Currently seeking a
              Full Stack Developer Internship.
            </p>

            {/* Raw hand-marker annotation */}
            <div className="pt-2 flex items-center justify-between border-t border-dashed border-ink/40">
              <span className="font-marker text-xl -rotate-2 text-ink">
                It&apos;s You vs. You.
              </span>
              <BarcodeSVG seed="ABOUT-DOSSIER-SD" height={24} className="w-20 h-6" />
            </div>
          </PressReveal>

          {/* Col 2: Archival Press Portrait Plate with scroll parallax + 3D tilt */}
          <motion.div
            style={{ y: plateY }}
            className="lg:col-span-4 flex flex-col items-center"
          >
            <PressReveal delay={0.12} className="w-full flex flex-col items-center">
              <TiltCard maxTilt={5} className="w-full flex justify-center">
                <AboutPressSketch className="w-full max-w-[330px] shadow-[6px_6px_0_#0b0b0b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0_#c81e1e] transition-all" />
              </TiltCard>
              <p className="mt-3 font-mono text-[10px] leading-relaxed text-center text-ash max-w-[320px]">
                FIG 1.0 — Archival monochrome portrait of {DEVELOPER.fullName}.
                Based in Vaijapur, Maharashtra — building and deploying full-stack web apps.
              </p>
            </PressReveal>
          </motion.div>

          {/* Col 3: Right Newspaper Sidebars (Metrics + Core Briefs) */}
          <PressReveal delay={0.2} className="lg:col-span-4 space-y-5 lg:border-l lg:border-ink/35 lg:pl-6">
            {/* Box 1: Key Press Stats */}
            <div className="border-2 border-ink bg-newsprint">
              <div className="bg-ink text-paper px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.2em] border-b-2 border-stamp">
                VERIFIED DISPATCH NUMBERS
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-ink/40">
                {PRESS_STATS.map((s) => (
                  <div key={s.label} className="p-3.5 hover:bg-stamp hover:text-paper transition-colors group">
                    <div className="font-display text-3xl md:text-4xl leading-none text-stamp group-hover:text-paper transition-colors">
                      <CountUpText value={s.num} />
                    </div>
                    <div className="font-mono text-[9px] tracking-[0.14em] mt-1.5 opacity-75">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Box 2: Newspaper Mini-Article */}
            <article className="border border-ink p-4 bg-paper">
              <h4 className="font-masthead font-bold text-lg leading-tight border-b border-ink pb-1.5 mb-2">
                Core Specialties Surge Across Full-Stack Systems
              </h4>
              <p className="font-grotesk text-[13px] leading-relaxed text-ink/85">
                React.js, Node.js, Express.js, Flask, PostgreSQL (Neon &amp; Supabase),
                MongoDB, MySQL, REST APIs, JWT/RBAC, Git &amp; GitHub, Docker, Nginx,
                and Linux VPS hosting — plus supervised ML with scikit-learn.
              </p>
              <div className="mt-3 font-mono text-[9px] tracking-[0.18em] text-right font-bold italic">
                More in Case Files →
              </div>
            </article>

            {/* Box 3: Stamp Quote with crisp pulse marker */}
            <motion.div
              whileHover={{ x: 4, rotate: -0.5 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="border-2 border-dashed border-stamp p-3.5 bg-paper flex items-center gap-3 cursor-default"
            >
              <span className="w-10 h-10 shrink-0 bg-stamp text-paper flex items-center justify-center font-display text-xl">
                !
              </span>
              <p className="font-mono text-[10px] leading-relaxed uppercase font-bold tracking-[0.06em]">
                &ldquo;SEEKING A FULL STACK DEVELOPER INTERNSHIP.&rdquo;
                <span className="block text-ash font-normal mt-0.5">
                  — {DEVELOPER.shortLocation} // +91 7972112460
                </span>
              </p>
            </motion.div>
          </PressReveal>
        </div>
      </div>
    </section>
  );
};
