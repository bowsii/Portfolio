import React from 'react';
import FadeIn from '../components/FadeIn';
import Typewriter from '../components/Typewriter';

const SERVICES = [
  {
    num: '01',
    name: 'Backend & APIs',
    desc: 'REST APIs and database-backed systems in Python and FastAPI, with PostgreSQL, authentication and clean deployments.',
    tags: ['FastAPI', 'PostgreSQL', 'asyncio', 'Docker'],
  },
  {
    num: '02',
    name: 'AI & RAG Systems',
    desc: 'Question-answering over PDFs, Word files and scanned documents, with hybrid search, reranking and page-level citations.',
    tags: ['Hybrid Search', 'BM25', 'Reranking', 'ChromaDB'],
  },
  {
    num: '03',
    name: 'AI Agent Tools',
    desc: 'Systems where several AI agents share work without repeating it, with safe task claiming and full audit records.',
    tags: ['Agent Coordination', 'Concurrency', 'Audit Logs'],
  },
  {
    num: '04',
    name: 'Full-Stack Web Apps',
    desc: 'React and Next.js front ends connected to a solid backend, built from first requirements to a live release.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    num: '05',
    name: 'Mobile & Offline Apps',
    desc: 'Android apps in Kotlin that keep working without internet, including voice commands on the device.',
    tags: ['Kotlin', 'Android', 'On-Device AI', 'Voice'],
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="px-5 sm:px-8 md:px-12 py-20 sm:py-28 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <div className="text-center mb-14 sm:mb-18">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block">
              // 02 What I Build
            </span>
            <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-space min-h-[1.15em] flex items-center justify-center">
              <Typewriter words={['Services']} typingSpeed={75} cursorColor="#C99B6D" />
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#A59B8F] max-w-lg mx-auto font-jakarta">
              From robust data architecture to autonomous AI agents and responsive user interfaces.
            </p>
          </div>
        </FadeIn>

        {/* Service List */}
        <div className="flex flex-col">
          {SERVICES.map((svc, i) => (
            <FadeIn key={svc.num} delay={i * 0.08} y={20}>
              <div
                className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-8 py-8 sm:py-10 border-b border-[#26211C] hover:border-[#C99B6D]/40 transition-colors"
              >
                {/* Left: Number + Title */}
                <div className="flex items-baseline gap-5 sm:gap-8 min-w-[280px]">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-[#C99B6D] select-none">
                    {svc.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#F4EFEA] group-hover:text-[#C99B6D] transition-colors font-space tracking-wide">
                    {svc.name}
                  </h3>
                </div>

                {/* Center: Description */}
                <p className="text-sm sm:text-base text-[#A59B8F] leading-relaxed max-w-xl font-jakarta">
                  {svc.desc}
                </p>

                {/* Right: Tech tags */}
                <div className="flex flex-wrap gap-1.5 md:justify-end min-w-[180px]">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#1C1814] text-[#C5BDB2] border border-[#2C2621]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
