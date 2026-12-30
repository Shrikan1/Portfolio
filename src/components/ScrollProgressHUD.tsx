import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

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

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor={item.num}
                className="font-mono text-[11px] font-semibold tracking-[0.14em] ink-underline hover:text-stamp transition-colors flex items-center gap-1"
              >
                <span className="text-stamp text-[9px]">{item.num}</span>
                {item.label}
              </a>
            ))}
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

      {/* Mobile full-screen brutalist sheet */}
      {menuOpen && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.32, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-40 bg-obsidian text-paper pt-20 px-6 pb-8 flex flex-col justify-between lg:hidden"
        >
          <div className="flex flex-col border-t border-paper/25">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-paper/25 py-5 flex items-baseline justify-between group"
              >
                <span className="font-display text-5xl tracking-[0.02em] group-hover:translate-x-2 transition-transform">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-paper/50">[{item.num}]</span>
              </a>
            ))}
          </div>
          <div className="font-mono text-[10px] tracking-[0.18em] text-paper/60 flex items-center justify-between">
            <span>{DEVELOPER.location}</span>
            <span>IST {timeStr}</span>
          </div>
        </motion.div>
      )}
    </>
  );
};
