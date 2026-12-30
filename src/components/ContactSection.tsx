import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';
import { MagneticWrapper, PressReveal, ScrambleText } from './Reveal';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], ['-3%', '0%']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 400);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(DEVELOPER.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-paper text-ink pt-20 md:pt-28 pb-10 px-4 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Monumental Callout Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b-4 border-ink">
          {/* Left: High-contrast headline & direct channels */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-[0.26em] text-stamp mb-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-stamp" />
                <ScrambleText text="SECTION 05 // OPEN DISPATCH & CONTACT" />
              </div>

              <motion.div style={{ x: titleX }}>
                <PressReveal direction="mask">
                  <h2 className="font-display text-[clamp(3.6rem,9.5vw,8.2rem)] leading-[0.82] uppercase">
                    LET&apos;S
                    <br />
                    <span className="text-stroke-stamp">BUILD</span> IT.
                  </h2>
                </PressReveal>
              </motion.div>

              <p className="mt-5 font-marker text-2xl text-ink -rotate-1 inline-block">
                risk is better than regret.
              </p>

              <p className="mt-5 font-grotesk text-base leading-relaxed text-ink/85 max-w-lg">
                Final-year B.Tech student (CGPA: 9.12/10) seeking a Full Stack Developer
                Internship. Open to freelance builds, REST API engineering, and
                production web deployments — based in {DEVELOPER.location}.
              </p>
            </div>

            {/* Direct email card + copy */}
            <div className="space-y-4">
              <div className="border-2 border-ink bg-newsprint p-4 flex flex-wrap items-center justify-between gap-4 shadow-[6px_6px_0_#c81e1e]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={18} className="shrink-0" />
                  <span className="font-mono text-xs sm:text-sm font-bold truncate">
                    {DEVELOPER.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 border border-ink bg-ink text-paper px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] hover:bg-stamp hover:border-stamp transition-colors"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>

              {/* Social press stamps */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'GITHUB', href: DEVELOPER.github, Icon: Github, external: true },
                  { label: 'LINKEDIN', href: DEVELOPER.linkedin, Icon: Linkedin, external: true },
                  { label: DEVELOPER.phone, href: DEVELOPER.phoneHref, Icon: Phone, external: false },
                ].map(({ label, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    data-cursor="OPEN"
                    className="border-2 border-ink p-3 bg-paper hover:bg-ink hover:text-paper transition-colors flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon size={15} className="shrink-0" />
                      <span className="font-mono text-[10px] font-bold tracking-[0.1em] truncate">
                        {label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="opacity-60 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Telegram / Press Dispatch Form */}
          <PressReveal delay={0.1} className="lg:col-span-6">
            <div className="border-2 border-ink bg-newsprint shadow-[10px_10px_0_#0b0b0b]">
              <div className="flex items-center justify-between bg-ink text-paper px-5 py-3 font-mono text-[10px] font-bold tracking-[0.22em]">
                <span>DISPATCH SLIP // NO. 2026</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stamp animate-pulse" />
                  RECEIVING
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 md:p-14 text-center space-y-5"
                >
                  <div className="inline-block border-4 border-stamp px-6 py-3 -rotate-3 bg-paper shadow-[6px_6px_0_#0b0b0b]">
                    <div className="font-display text-4xl tracking-[0.06em] text-stamp">
                      STAMPED &amp; RECEIVED
                    </div>
                  </div>
                  <p className="font-grotesk text-sm text-ink/80 max-w-sm mx-auto">
                    Your dispatch has been logged in Shrikant&apos;s inbox. Expect a direct
                    reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border-2 border-ink bg-ink text-paper px-5 py-2.5 font-mono text-xs font-bold tracking-[0.18em] hover:bg-paper hover:text-ink transition-colors"
                  >
                    SEND ANOTHER DISPATCH
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] font-bold tracking-[0.2em] mb-1.5 text-stamp"
                    >
                      01 // YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohan Kulkarni"
                      className="w-full border-2 border-ink bg-paper px-4 py-3 font-grotesk text-sm focus:outline-none focus:shadow-[4px_4px_0_#0b0b0b] transition-shadow"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] font-bold tracking-[0.2em] mb-1.5 text-stamp"
                    >
                      02 // RETURN EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full border-2 border-ink bg-paper px-4 py-3 font-grotesk text-sm focus:outline-none focus:shadow-[4px_4px_0_#0b0b0b] transition-shadow"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] font-bold tracking-[0.2em] mb-1.5 text-stamp"
                    >
                      03 // PROJECT / ROLE BRIEF *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me what we are building, timeline, and scope..."
                      className="w-full border-2 border-ink bg-paper px-4 py-3 font-grotesk text-sm resize-none focus:outline-none focus:shadow-[4px_4px_0_#0b0b0b] transition-shadow"
                    />
                  </div>

                  <MagneticWrapper strength={0.14} className="w-full">
                    <button
                      type="submit"
                      data-cursor="SEND"
                      className="w-full border-2 border-ink bg-ink text-paper py-3.5 font-mono text-xs font-bold tracking-[0.22em] flex items-center justify-center gap-2.5 shadow-[5px_5px_0_#c81e1e] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                    >
                      <Send size={15} />
                      TRANSMIT DISPATCH
                    </button>
                  </MagneticWrapper>
                </form>
              )}
            </div>
          </PressReveal>
        </div>

        {/* Classic Newspaper Signature Footer */}
        <footer className="pt-8">
          {/* Monumental Full-Width Signature Name */}
          <PressReveal direction="mask" className="pt-2 pb-2 select-none">
            <a
              href="#hero"
              data-cursor="HOME"
              aria-label={DEVELOPER.name}
              className="group block w-full overflow-hidden"
            >
              <svg
                viewBox="0 0 1000 135"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-auto block"
                aria-hidden="true"
              >
                <text
                  x="0"
                  y="118"
                  textLength="978"
                  lengthAdjust="spacingAndGlyphs"
                  className="fill-[#0b0b0b] group-hover:fill-[#c81e1e] transition-colors duration-300"
                  fontFamily="Anton, Impact, sans-serif"
                  fontSize="132"
                  letterSpacing="-1"
                >
                  {DEVELOPER.name}
                </text>
                <circle cx="991" cy="109" r="9" fill="#c81e1e" />
              </svg>
            </a>
          </PressReveal>
        </footer>
      </div>
    </section>
  );
};
