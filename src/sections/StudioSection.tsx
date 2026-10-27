import React from 'react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import Card3D from '../components/Card3D';
import Typewriter from '../components/Typewriter';
import { Sparkles, Terminal, Code2 } from 'lucide-react';

const StudioSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="studio"
      className="px-5 sm:px-8 md:px-12 py-20 sm:py-28 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <span className="font-syne text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block font-semibold">
            // 06 Co-founder &amp; Builder
          </span>
          <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-syne mb-5 min-h-[1.15em] flex items-center justify-center">
            <Typewriter words={['Studio Hexraei']} typingSpeed={75} cursorColor="#C99B6D" />
          </h2>
          <p className="text-sm sm:text-base md:text-[17px] text-[#EADBCC] leading-relaxed max-w-2xl mx-auto font-jakarta mb-10">
            Studio Hexraei is a small studio I co-founded. We build our own software products and take
            on client projects, from the design of the app to the working backend.
          </p>
        </FadeIn>

        {/* Clean Studio Statement & Engagement Card with 3D Specular Tilt */}
        <FadeIn delay={0.15} y={20}>
          <Card3D maxTilt={5} glareOpacity={0.18} className="max-w-2xl mx-auto rounded-3xl">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#161412] border border-[#C99B6D]/30 shadow-xl flex flex-col items-center gap-6">
              <div className="flex flex-wrap justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F1A15] border border-[#2C2621] text-[11px] font-mono text-[#C99B6D]">
                  <Sparkles size={12} />
                  <span>Custom Software Products</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F1A15] border border-[#2C2621] text-[11px] font-mono text-[#C99B6D]">
                  <Terminal size={12} />
                  <span>Production Backends</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F1A15] border border-[#2C2621] text-[11px] font-mono text-[#C99B6D]">
                  <Code2 size={12} />
                  <span>Full-Stack Web &amp; Mobile</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm uppercase tracking-wide text-[#EADBCC] font-space font-medium">
                Open for freelance and client projects through the studio.
              </p>

              <ContactButton label="Work With Us" onClick={scrollToContact} />
            </div>
          </Card3D>
        </FadeIn>
      </div>
    </section>
  );
};

export default StudioSection;
