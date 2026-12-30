import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

const LOADER_STAGES = [
  'CALIBRATING PRESS...',
  'SETTING TYPE & INK...',
  'LOADING CASE FILES...',
  'EDITION READY // 2026',
];

/** Exact 3.0-second brutalist broadsheet editorial loader matching the site theme */
export const PressIntroCurtain: React.FC = () => {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const DURATION_MS = 3000;
    const startTime = performance.now();
    let rafId = 0;

    // Lock page scroll while loader runs
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed < DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setShow(false);
        document.body.style.overflow = prevOverflow;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const stageIndex = Math.min(
    LOADER_STAGES.length - 1,
    Math.floor((progress / 100) * LOADER_STAGES.length)
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio ${Math.round(progress)} percent`}
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.58, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[200] bg-obsidian text-paper dark-grain flex flex-col justify-between p-5 sm:p-8 md:p-10 select-none overflow-hidden"
        >
          {/* Subtle architectural micro-grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #f0ede6 1px, transparent 1px), linear-gradient(to bottom, #f0ede6 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Top Registration Bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.24em] text-paper/70 uppercase border-b border-paper/20 pb-3">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-stamp animate-pulse" />
              {DEVELOPER.edition}
            </span>
            <span className="hidden sm:inline">{DEVELOPER.shortLocation}</span>
            <span className="text-stamp font-bold">LOADING</span>
          </div>

          {/* Center Monumental Liquid Ink-Fill Name */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto px-2">
            {/* Rotating crosshair registration mark */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              viewBox="0 0 32 32"
              fill="none"
              className="w-7 h-7 sm:w-8 sm:h-8 mb-5 sm:mb-7"
              aria-hidden="true"
            >
              <line x1="16" y1="0" x2="16" y2="32" stroke="#f0ede6" strokeWidth="1" opacity="0.55" />
              <line x1="0" y1="16" x2="32" y2="16" stroke="#f0ede6" strokeWidth="1" opacity="0.55" />
              <circle cx="16" cy="16" r="4" stroke="#c81e1e" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="1.5" fill="#c81e1e" />
            </motion.svg>

            {/* Outlined base + solid ink-fill clip layer advancing left→right 0%→100% */}
            <div className="relative font-display uppercase leading-[0.86] tracking-[0.02em] text-[clamp(3.2rem,13vw,9.2rem)]">
              <div className="text-stroke-muted opacity-70" aria-hidden="true">
                {DEVELOPER.firstName}
                <br />
                {DEVELOPER.lastName}
              </div>
              <div
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
                className="absolute inset-0 text-paper"
              >
                {DEVELOPER.firstName}
                <br />
                <span className="text-stamp">{DEVELOPER.lastName}</span>
              </div>
            </div>

            {/* Dynamic stage status */}
            <div className="mt-6 font-mono text-[10px] sm:text-xs tracking-[0.26em] text-paper/75 uppercase">
              {LOADER_STAGES[stageIndex]}
            </div>
          </div>

          {/* Bottom Progress Bar + Exact Percentage Counter */}
          <div className="relative z-10 border-t border-paper/20 pt-4 space-y-3">
            <div className="flex items-end justify-between gap-4">
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] text-paper/60 uppercase">
                FULL STACK DEVELOPER // 2026
              </div>
              <div className="font-display text-4xl sm:text-5xl md:text-6xl leading-none tabular-nums text-paper">
                {String(Math.round(progress)).padStart(2, '0')}
                <span className="text-stamp text-2xl sm:text-3xl ml-0.5">%</span>
              </div>
            </div>

            <div className="w-full h-[3px] bg-paper/20 overflow-hidden">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full bg-stamp origin-left"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const NAV_ITEMS = [
  { label: 'PROJECTS', href: '#projects', num: '01' },
  { label: 'STACK', href: '#stack', num: '02' },
  { label: 'EDUCATION', href: '#education', num: '03' },
  { label: 'ABOUT', href: '#about', num: '04' },
  { label: 'CONTACT', href: '#contact', num: '05' },
];

export const Navbar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('01 // PROJECTS');
  const [activeHref, setActiveHref] = useState('#projects');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Hide navbar completely over the pure poster hero section
      setVisible(y > window.innerHeight * 0.72);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((y / max) * 100)) : 0);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_ITEMS[i].href);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActiveSection(`${NAV_ITEMS[i].num} // ${NAV_ITEMS[i].label}`);
          setActiveHref(NAV_ITEMS[i].href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
          timeZone: 'Asia/Kolkata',
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearInterval(id);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b bg-paper/95 backdrop-blur-sm border-ink text-ink ${
          visible || menuOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          {/* Brand masthead stamp */}
          <a
            href="#hero"
            data-cursor="HOME"
            className="flex items-center gap-2.5 group"
          >
            <span className="w-6 h-6 bg-stamp text-paper flex items-center justify-center font-display text-sm leading-none group-hover:bg-ink transition-colors">
              S
            </span>
            <div className="leading-none">
              <div className="font-display text-sm tracking-[0.06em]">
                {DEVELOPER.name}
              </div>
              <div className="font-mono text-[8px] tracking-[0.18em] text-ash hidden sm:block">
                {DEVELOPER.edition} // IST {timeStr}
              </div>
            </div>
          </a>

          {/* Desktop links with magnetic sliding active indicator */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-cursor={item.num}
                  className={`relative py-1 font-mono text-[11px] font-semibold tracking-[0.14em] ink-underline transition-colors flex items-center gap-1 ${
                    isActive ? 'text-stamp' : 'hover:text-stamp'
                  }`}
                >
                  <span className="text-stamp text-[9px]">{item.num}</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute -bottom-[11px] inset-x-0 h-[2.5px] bg-stamp"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Status pill + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              data-cursor="HIRE"
              className="hidden sm:inline-flex items-center gap-2 border border-ink bg-ink text-paper px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] hover:bg-paper hover:text-ink transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-stamp animate-pulse" />
              DISPATCH
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="lg:hidden border border-ink p-1.5 bg-paper hover:bg-ink hover:text-paper transition-colors"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[3px] bg-stamp origin-left w-full"
        />
      </header>

      {/* Floating bottom-right live scroll telemetry pill (hidden over pure hero poster) */}
      <div
        className={`fixed bottom-4 right-4 z-40 hidden md:flex items-center gap-3 border-2 border-ink bg-paper/95 text-ink px-3 py-1.5 shadow-[4px_4px_0_#c81e1e] transition-all duration-300 pointer-events-none ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-stamp animate-pulse" />
        <span className="font-mono text-[9px] font-bold tracking-[0.18em]">
          {activeSection}
        </span>
        <span className="w-[1px] h-3 bg-ink/30" />
        <span className="font-mono text-[10px] font-bold text-stamp tabular-nums">
          {String(scrollPct).padStart(2, '0')}%
        </span>
      </div>

      {/* Mobile full-screen brutalist sheet with smooth exit & staggered link reveals */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.34, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 bg-obsidian text-paper pt-20 px-6 pb-8 flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col border-t border-paper/25">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-paper/25 py-5 flex items-baseline justify-between group"
                >
                  <span className="font-display text-5xl tracking-[0.02em] group-hover:translate-x-2 group-hover:text-stamp transition-all">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-paper/50">[{item.num}]</span>
                </motion.a>
              ))}
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-paper/60 flex items-center justify-between">
              <span>{DEVELOPER.location}</span>
              <span>IST {timeStr}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
