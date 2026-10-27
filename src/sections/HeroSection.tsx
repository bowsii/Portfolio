import React from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import Card3D from '../components/Card3D';
import ContactButton from '../components/ContactButton';
import { Terminal } from 'lucide-react';

import Typewriter from '../components/Typewriter';

// Each nav link styled with a font according to its topic:
// About -> Plus Jakarta Sans (humanist, biographical)
// Services -> Space Grotesk (technical capability)
// Projects -> JetBrains Mono (code, systems, engineering)
// Studio -> Syne (creative boutique studio)
// Contact -> Kanit (clear call to action)
const navLinks = [
  { label: 'ABOUT', href: '#about', fontClass: 'font-jakarta' },
  { label: 'SERVICES', href: '#services', fontClass: 'font-space' },
  { label: 'PROJECTS', href: '#projects', fontClass: 'font-mono' },
  { label: 'CERTS', href: '#certifications', fontClass: 'font-space' },
  { label: 'RESUME', href: '#resume', fontClass: 'font-mono' },
  { label: 'STUDIO', href: '#studio', fontClass: 'font-syne' },
  { label: 'CONTACT', href: '#contact', fontClass: 'font-kanit' },
];

const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-5 pb-8 px-4 sm:px-8 md:px-12 overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* Background ambient warm illumination */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] md:w-[650px] h-[340px] sm:h-[500px] pointer-events-none -z-0 opacity-25 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(201, 155, 109, 0.35) 0%, rgba(74, 55, 40, 0.2) 50%, transparent 75%)',
        }}
      />

      {/* Floating curved, smaller navbar */}
      <header className="relative z-30 w-full flex justify-center pt-2">
        <FadeIn delay={0} y={-15}>
          <nav
            aria-label="Main Navigation"
            className="flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#C99B6D]/20 bg-[#141210]/85 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#C99B6D]/40"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider text-[#D5CDC3] hover:text-[#FFFFFF] hover:bg-[#25201A] transition-all duration-200 ${link.fontClass}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>
      </header>

      {/* Hero heading & center stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-6 sm:my-8 text-center max-w-5xl mx-auto w-full">
        {/* Energetic hero title with live typing effect */}
        <FadeIn delay={0.1} y={25}>
          <h1 className="hero-heading font-black tracking-tight leading-none text-4xl sm:text-6xl md:text-7xl lg:text-8xl max-w-4xl mx-auto min-h-[1.15em] flex items-center justify-center">
            <Typewriter
              words={['Hello there, Im Bowsii!!']}
              typingSpeed={60}
              cursorColor="#C99B6D"
              showCursor={false}
            />
          </h1>
        </FadeIn>

        {/* Dynamic rotating typewriter sub-tagline */}
        <FadeIn delay={0.25} y={20}>
          <div className="mt-3 text-xs sm:text-sm md:text-base font-light uppercase tracking-wider text-[#B8ADA0] max-w-xl mx-auto font-space min-h-[1.8em] flex items-center justify-center gap-2">
            <span className="text-[#C99B6D] font-mono text-xs sm:text-sm">&gt;</span>
            <Typewriter
              words={[
                'Backend & AI Developer',
                'Building RAG & Multi-Agent Systems',
                'Distributed Systems & Concurrency Architecture',
              ]}
              typingSpeed={45}
              deletingSpeed={25}
              pauseTime={2200}
              cursorColor="#C99B6D"
              showCursor={false}
              className="text-[#EADBCC]"
            />
          </div>
        </FadeIn>

        {/* Hero Portrait with professional 3D specular depth & floating spatial tags */}
        <div className="relative mt-7 sm:mt-9 group">
          <Magnet
            padding={120}
            strength={3.5}
            activeTransition="transform 0.25s ease-out"
            inactiveTransition="transform 0.5s ease-in-out"
            className="relative z-10"
          >
            <FadeIn delay={0.3} y={25}>
              <Card3D
                maxTilt={9}
                glareOpacity={0.25}
                className="mx-auto w-[205px] sm:w-[245px] md:w-[285px] aspect-[3/4] rounded-3xl p-1.5 bg-gradient-to-b from-[#C99B6D]/40 via-[#4A3728]/30 to-[#1A1714] shadow-[0_20px_50px_rgba(0,0,0,0.7)] group-hover:shadow-[0_25px_60px_rgba(201,155,109,0.22)]"
              >
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#161412] transform-style-3d">
                  <img
                    src="/bowsick.jpg"
                    alt="Bowsickdharan P"
                    className="w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Micro floating status pill inside portrait with 3D Z-elevation */}
                  <div
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#0E0D0C]/90 backdrop-blur-md border border-[#C99B6D]/25 text-[11px] text-[#EADBCC] font-mono shadow-md"
                    style={{ transform: 'translateZ(24px)' }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Terminal size={12} className="text-[#C99B6D]" />
                      <span>Bowsickdharan P</span>
                    </span>
                    <span className="text-[10px] text-[#A59B8F]">Coimbatore, IN</span>
                  </div>
                </div>
              </Card3D>
            </FadeIn>
          </Magnet>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 max-w-5xl mx-auto w-full pt-4 border-t border-[#2C2621]/60">
        <FadeIn delay={0.4} y={15}>
          <p className="text-center sm:text-left text-xs sm:text-[13px] font-light uppercase tracking-wide leading-relaxed text-[#B8ADA0] max-w-xs sm:max-w-md font-space">
            backend and ai developer building rag systems, multi-agent tools and apps that run in production. co-founder of studio hexraei.
          </p>
        </FadeIn>

        <FadeIn delay={0.45} y={15}>
          <ContactButton
            label="Contact Me"
            onClick={() => scrollTo('#contact')}
          />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
