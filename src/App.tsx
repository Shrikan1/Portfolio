import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, PressIntroCurtain } from './components/ScrollProgressHUD';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/Reveal';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { AmbientSoundToggle } from './components/AmbientSoundToggle';

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-paper text-ink overflow-x-clip">
      {/* Global paper / film noise grain texture */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Custom inverted crosshair cursor */}
      <CustomCursor />

      {/* Quick once-per-session editorial press-curtain intro */}
      <PressIntroCurtain />

      {/* Fixed brutalist broadsheet navigation */}
      <Navbar />

      {/* Ambient Dark Lo-Fi / Analog Tape Hip-Hop Toggle (OFF by default) */}
      <AmbientSoundToggle />

      <main>
        <HeroSection />

        <MarqueeStrip
          variant="dark"
          items={[
            'SHRIKANT DHOTRE',
            'FULL STACK DEVELOPER',
            'SOFTWARE DEVELOPER',
            'CGPA 9.12 / 10',
          ]}
        />

        <ProjectsSection />

        <MarqueeStrip
          variant="light"
          fast
          reverse
          items={[
            '40 TABLE SCHEMAS MIGRATED',
            '757 → 0 ESLINT ERRORS',
            '88 REST APIS TESTED',
            'RBAC FOR 4 USER ROLES',
            '92.14% ML TEST ACCURACY',
          ]}
        />

        <TechStackSection />

        <EducationSection />

        <AboutSection />

        <MarqueeStrip
          variant="hazard"
          items={[
            'CROSSQ ~100 USERS',
            'PLACITO 200+ STUDENTS',
            'NGINX & SSL/HTTPS',
            'SOLIDITY & IPFS',
            'OPEN FOR INTERNSHIP',
          ]}
        />

        <ContactSection />
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;
