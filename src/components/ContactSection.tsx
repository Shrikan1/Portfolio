import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Coffee,
  Cpu,
  Flame,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';
import { PressReveal, ScrambleText } from './Reveal';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], ['-2%', '0%']);
  const footerTopX = useTransform(scrollYProgress, [0.35, 1], ['-2.5%', '0%']);
  const footerBotX = useTransform(scrollYProgress, [0.35, 1], ['2.5%', '0%']);
  const luffyY = useTransform(scrollYProgress, [0.25, 0.9], [28, 0]);
  const luffyRotate = useTransform(scrollYProgress, [0.25, 0.9], [-4, 0]);

  const contactLinks = [
    {
      label: DEVELOPER.email,
      href: `mailto:${DEVELOPER.email}`,
      Icon: Mail,
      external: false,
    },
    {
      label: 'GITHUB',
      href: DEVELOPER.github,
      Icon: Github,
      external: true,
    },
    {
      label: 'LINKEDIN',
      href: DEVELOPER.linkedin,
      Icon: Linkedin,
      external: true,
    },
    {
      label: DEVELOPER.phone,
      href: DEVELOPER.phoneHref,
      Icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-paper text-ink pt-16 md:pt-24 pb-10 px-4 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Clean Minimal Callout Header + Single-Row Underlined Contact Links */}
        <div className="pb-12 md:pb-16 border-b-4 border-ink">
          <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-stamp" />
            <ScrambleText text="SECTION 05 // OPEN DISPATCH & CONTACT" />
          </div>

          <motion.div style={{ x: titleX }}>
            <PressReveal direction="mask">
              <h2 className="font-display text-[clamp(3.6rem,9.5vw,8rem)] leading-[0.84] uppercase">
                LET&apos;S <span className="text-stroke-stamp">BUILD</span> IT.
              </h2>
            </PressReveal>
          </motion.div>

          <p className="mt-4 font-marker text-xl sm:text-2xl text-ink -rotate-1 inline-block">
            risk is better than regret.
          </p>

          {/* All 4 contact options in one clean borderless line with staggered entrance + animated underline */}
          <nav
            aria-label="Contact links"
            className="mt-10 md:mt-12 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-8 gap-y-5"
          >
            {contactLinks.map(({ label, href, Icon, external }, idx) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: 0.08 + idx * 0.07, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -2 }}
                data-cursor="OPEN"
                className="group relative inline-flex items-center gap-2.5 pb-1.5 min-h-[44px] font-mono text-xs sm:text-sm font-bold tracking-[0.12em] text-ink hover:text-stamp transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stamp focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <Icon
                  size={16}
                  className="shrink-0 text-ink/75 group-hover:text-stamp transition-colors duration-200"
                />
                <span>{label}</span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-ink/55 group-hover:text-stamp group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                />
                {/* Crisp base underline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-ink/35"
                />
                {/* Animated sliding crimson sweep underline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2.5px] bg-stamp origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
              </motion.a>
            ))}
          </nav>
        </div>

        {/* HUMANKIND-Inspired Illustrated Signature Footer — Luffy scaled big to fill the upper viewport space */}
        <footer className="relative pt-7 sm:pt-8 md:pt-8 pb-8 sm:pb-3 md:pb-1 overflow-hidden">
          <div className="relative mx-auto w-full max-w-[min(1040px,136svh)] select-none">
            {/* Playful floating developer & flame icons perched on and around the name */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30"
            >
              {/* Crimson flames */}
              <motion.div
                animate={{ y: [0, -9, 0], rotate: [-8, 7, -8] }}
                transition={{ repeat: Infinity, duration: 4.1, ease: 'easeInOut' }}
                className="absolute top-[22%] left-[4%] text-stamp"
              >
                <Flame size={22} strokeWidth={2.2} fill="#c81e1e" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -7, 0], rotate: [8, -8, 8] }}
                transition={{ repeat: Infinity, duration: 4.6, delay: 0.9, ease: 'easeInOut' }}
                className="absolute top-[46%] right-[6%] text-stamp"
              >
                <Flame size={19} strokeWidth={2.2} fill="#c81e1e" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-6, 8, -6] }}
                transition={{ repeat: Infinity, duration: 3.9, delay: 1.5, ease: 'easeInOut' }}
                className="hidden sm:block absolute top-[40%] left-[4%] text-stamp"
              >
                <Flame size={16} strokeWidth={2.2} fill="#c81e1e" />
              </motion.div>

              {/* Code & dev badges */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [6, -5, 6] }}
                transition={{ repeat: Infinity, duration: 5.0, delay: 0.4, ease: 'easeInOut' }}
                className="absolute top-[12%] right-[12%] border-2 border-ink bg-paper px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0_#c81e1e]"
              >
                &lt;/&gt;
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-6, 4, -6] }}
                transition={{ repeat: Infinity, duration: 5.3, delay: 0.8, ease: 'easeInOut' }}
                className="hidden sm:flex absolute top-[34%] left-[11%] border-2 border-ink bg-ink text-paper px-1.5 py-0.5 font-mono text-[10px] font-bold shadow-[2px_2px_0_#c81e1e]"
              >
                &#123; &#125;
              </motion.div>
              <motion.div
                animate={{ y: [0, 7, 0], rotate: [-10, 8, -10] }}
                transition={{ repeat: Infinity, duration: 4.8, delay: 0.2, ease: 'easeInOut' }}
                className="absolute top-[2%] left-[8%] text-ink"
              >
                <Sparkles size={19} strokeWidth={2.1} />
              </motion.div>
              <motion.div
                animate={{ y: [0, -7, 0], rotate: [8, -6, 8] }}
                transition={{ repeat: Infinity, duration: 5.2, delay: 1.2, ease: 'easeInOut' }}
                className="hidden sm:flex absolute top-[54%] left-[2%] border border-ink bg-newsprint p-1.5 text-ink shadow-[2px_2px_0_#0b0b0b]"
              >
                <Code2 size={15} strokeWidth={2.2} />
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [-7, 7, -7] }}
                transition={{ repeat: Infinity, duration: 4.9, delay: 0.5, ease: 'easeInOut' }}
                className="hidden sm:flex absolute top-[26%] right-[19%] border border-ink bg-paper p-1.5 text-ink shadow-[2px_2px_0_#0b0b0b]"
              >
                <Terminal size={15} strokeWidth={2.2} />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [10, -8, 10] }}
                transition={{ repeat: Infinity, duration: 4.5, delay: 1.0, ease: 'easeInOut' }}
                className="hidden md:flex absolute top-[34%] right-[8%] border border-ink bg-ink p-1.5 text-paper shadow-[2px_2px_0_#c81e1e]"
              >
                <Cpu size={15} strokeWidth={2.1} />
              </motion.div>
              <motion.div
                animate={{ y: [0, 7, 0], rotate: [-8, 6, -8] }}
                transition={{ repeat: Infinity, duration: 5.5, delay: 0.7, ease: 'easeInOut' }}
                className="hidden md:flex absolute top-[62%] right-[2%] border border-ink bg-newsprint p-1.5 text-stamp shadow-[2px_2px_0_#0b0b0b]"
              >
                <Zap size={14} strokeWidth={2.2} fill="#c81e1e" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -7, 0], rotate: [6, -6, 6] }}
                transition={{ repeat: Infinity, duration: 5.1, delay: 1.6, ease: 'easeInOut' }}
                className="hidden md:flex absolute bottom-[12%] left-[25%] border border-ink bg-paper p-1.5 text-ink shadow-[2px_2px_0_#0b0b0b]"
              >
                <GitBranch size={14} strokeWidth={2.2} />
              </motion.div>
              <motion.div
                animate={{ y: [0, 6, 0], rotate: [-10, 8, -10] }}
                transition={{ repeat: Infinity, duration: 4.7, delay: 1.3, ease: 'easeInOut' }}
                className="hidden md:flex absolute bottom-[16%] right-[26%] border border-ink bg-newsprint p-1.5 text-ink shadow-[2px_2px_0_#c81e1e]"
              >
                <Coffee size={14} strokeWidth={2.2} />
              </motion.div>
            </div>

            <a
              href="#hero"
              data-cursor="HOME"
              aria-label={`${DEVELOPER.name} — back to top`}
              className="block relative"
            >
              {/* Monkey D. Luffy sitting cheerfully RIGHT ON TOP of SHRIKANT DHOTRE */}
              <motion.div
                style={{ y: luffyY, rotate: luffyRotate }}
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 flex justify-center pointer-events-none"
              >
                <motion.div
                  animate={{
                    y: [0, -3.5, 0],
                    rotate: [-1.1, 1.1, -1.1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.6,
                    ease: 'easeInOut',
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.045,
                    rotate: -2,
                    transition: { type: 'spring', stiffness: 360, damping: 16 },
                  }}
                  className="pointer-events-auto relative origin-bottom will-change-transform flex justify-center -mb-[clamp(78px,19.5svh,154px)]"
                >
                  {/* Subtle anime joy/energy comic ticks floating above Luffy's straw hat */}
                  <svg
                    viewBox="0 0 120 44"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[8.5%] left-1/2 -translate-x-1/2 w-[50%] h-auto z-30"
                  >
                    <motion.path
                      d="M16 34 L6 18"
                      stroke="#c81e1e"
                      strokeWidth="3"
                      strokeLinecap="round"
                      animate={{ opacity: [0.2, 1, 0.2], pathLength: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
                    />
                    <motion.path
                      d="M60 22 L60 4"
                      stroke="#0b0b0b"
                      strokeWidth="3"
                      strokeLinecap="round"
                      animate={{ opacity: [0.25, 1, 0.25], y: [3, -2, 3] }}
                      transition={{ repeat: Infinity, duration: 1.7, delay: 0.25, ease: 'easeInOut' }}
                    />
                    <motion.path
                      d="M104 34 L114 18"
                      stroke="#c81e1e"
                      strokeWidth="3"
                      strokeLinecap="round"
                      animate={{ opacity: [0.2, 1, 0.2], pathLength: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1.9, delay: 0.5, ease: 'easeInOut' }}
                    />
                  </svg>

                  {/* Tiny playful "SHIP & SAIL!" stamp speech badge peeking near Luffy */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [0, -4, 0], rotate: [5, 2, 5] }}
                    transition={{ repeat: Infinity, duration: 3.1, delay: 0.4, ease: 'easeInOut' }}
                    className="hidden sm:inline-flex items-center gap-1 absolute top-[8%] -right-[56%] border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] uppercase text-ink shadow-[2.5px_2.5px_0_#c81e1e] whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-stamp" />
                    SHIP &amp; SAIL!
                  </motion.span>

                  <img
                    src="/assets/footer-luffy.png"
                    alt="Monkey D. Luffy sitting cheerfully on top of Shrikant Dhotre's name"
                    className="h-[clamp(225px,53svh,420px)] w-auto block select-none"
                    style={{
                      filter:
                        'drop-shadow(2.5px 0 0 #f0ede6) drop-shadow(-2.5px 0 0 #f0ede6) drop-shadow(0 2.5px 0 #f0ede6) drop-shadow(0 -2.5px 0 #f0ede6) drop-shadow(0 12px 18px rgba(11,11,11,0.28))',
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* Line 1: SHRIKANT */}
              <motion.div style={{ x: footerTopX }} className="w-full relative z-10">
                <svg
                  viewBox="0 0 1000 185"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-auto block"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="footerHalftoneTop"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width="8" height="8" fill="#0b0b0b" />
                      <circle cx="2" cy="2" r="1.15" fill="#f0ede6" opacity="0.32" />
                      <circle cx="6" cy="6" r="0.9" fill="#f0ede6" opacity="0.22" />
                    </pattern>
                  </defs>
                  <text
                    x="500"
                    y="162"
                    textAnchor="middle"
                    textLength="960"
                    lengthAdjust="spacingAndGlyphs"
                    fill="url(#footerHalftoneTop)"
                    fontFamily="Anton, Impact, sans-serif"
                    fontSize="196"
                    letterSpacing="-2"
                  >
                    {DEVELOPER.firstName}
                  </text>
                </svg>
              </motion.div>

              {/* Line 2: DHOTRE */}
              <motion.div
                style={{ x: footerBotX }}
                className="w-[62%] sm:w-[70%] md:w-[76%] mx-auto -mt-[4%] sm:-mt-[3.5%] relative z-10"
              >
                <svg
                  viewBox="0 0 820 185"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-auto block"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="footerHalftoneBot"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width="8" height="8" fill="#0b0b0b" />
                      <circle cx="2" cy="2" r="1.15" fill="#f0ede6" opacity="0.32" />
                      <circle cx="6" cy="6" r="0.9" fill="#f0ede6" opacity="0.22" />
                    </pattern>
                  </defs>
                  <text
                    x="410"
                    y="162"
                    textAnchor="middle"
                    textLength="790"
                    lengthAdjust="spacingAndGlyphs"
                    fill="url(#footerHalftoneBot)"
                    fontFamily="Anton, Impact, sans-serif"
                    fontSize="196"
                    letterSpacing="-1"
                  >
                    {DEVELOPER.lastName}
                  </text>
                </svg>
              </motion.div>
            </a>

            {/* Cute monochrome cartoon mascots sitting on the baseline echoing Reference/footer.jpg */}
            <motion.img
              src="/assets/footer-mascot-bear.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{
                opacity: { duration: 0.55 },
                x: { duration: 0.55 },
                y: { repeat: Infinity, duration: 4.4, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 4.4, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute bottom-[4px] sm:bottom-[6px] left-[0%] sm:left-[1%] md:left-[2%] z-20 w-[62px] sm:w-[100px] md:w-[138px] lg:w-[156px] h-auto block select-none"
              style={{
                filter:
                  'drop-shadow(2px 0 0 #f0ede6) drop-shadow(-2px 0 0 #f0ede6) drop-shadow(0 2px 0 #f0ede6) drop-shadow(0 -2px 0 #f0ede6)',
              }}
            />
            <motion.img
              src="/assets/footer-mascot-cat.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              animate={{ y: [0, -6, 0], rotate: [1.5, -1.5, 1.5] }}
              transition={{
                opacity: { duration: 0.55, delay: 0.1 },
                x: { duration: 0.55, delay: 0.1 },
                y: { repeat: Infinity, duration: 4.8, delay: 0.5, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 4.8, delay: 0.5, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute bottom-[4px] sm:bottom-[6px] right-[0%] sm:right-[1%] md:right-[3%] z-20 w-[52px] sm:w-[84px] md:w-[114px] lg:w-[130px] h-auto block select-none"
              style={{
                filter:
                  'drop-shadow(2px 0 0 #f0ede6) drop-shadow(-2px 0 0 #f0ede6) drop-shadow(0 2px 0 #f0ede6) drop-shadow(0 -2px 0 #f0ede6)',
              }}
            />

            {/* Ground Ink Horizon Line echoing footer.jpg */}
            <svg
              viewBox="0 0 1140 16"
              fill="none"
              aria-hidden="true"
              className="w-full h-4 -mt-1 relative z-20"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M0 10 Q 120 4, 240 10 T 480 9 T 720 11 T 960 8 T 1140 10"
                stroke="#0b0b0b"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>
        </footer>
      </div>
    </section>
  );
};
