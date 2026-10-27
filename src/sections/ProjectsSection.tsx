import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import Card3D from '../components/Card3D';
import Typewriter from '../components/Typewriter';
import {
  GitPullRequest,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Mic,
  FileText,
  Database,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface FeatureHighlight {
  label: string;
  detail: string;
  icon: React.ReactNode;
}

interface Project {
  num: string;
  category: string;
  name: string;
  desc: string;
  tech: string[];
  features: FeatureHighlight[];
  architectureNote: string;
  githubUrl?: string;
  liveUrl?: string;
}

const PROJECTS: Project[] = [
  {
    num: '01',
    category: 'AI / Document Q&A',
    name: 'Kiyo AI',
    desc: 'Ask questions about your PDFs, Word files, text files and scanned pages, by voice or text, in 9+ languages. Answers come with page-level citations.',
    architectureNote: 'Built with OCR fallback for scans, hybrid dense plus BM25 search with Reciprocal Rank Fusion (RRF), cross-encoder reranking, per-user data isolation, and low-latency speech-to-text / text-to-speech pipelines.',
    tech: ['Python', 'FastAPI', 'Hybrid RAG', 'BM25', 'Cross-Encoder Reranking', 'ChromaDB', 'OCR', 'Voice STT/TTS'],
    githubUrl: 'https://github.com/bowsii',
    features: [
      {
        label: 'Hybrid Retrieval',
        detail: 'Dense semantic embeddings + sparse BM25 fused via Reciprocal Rank Fusion (RRF)',
        icon: <Cpu size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Page Citations',
        detail: 'Cross-encoder reranking delivers precise, verifiable page-level document citations',
        icon: <FileText size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Multilingual & Voice',
        detail: 'End-to-end question answering in 9+ languages with on-device/streaming speech support',
        icon: <Mic size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'OCR Pipeline',
        detail: 'Automatic fallback extraction for flattened or scanned document pages',
        icon: <CheckCircle2 size={16} className="text-[#C99B6D]" />,
      },
    ],
  },
  {
    num: '02',
    category: 'AI Agents',
    name: 'Quorum',
    desc: 'A shared board where AI agents and a person coordinate live. Agents post what they plan to do, get stopped if someone already has it, and share findings.',
    architectureNote: 'Database-enforced atomic task claiming, duplicate detection via ChromaDB vector similarity, claim expiry with auto-cleanup, and complete audit logging. Verified with 80 pytest tests including race conditions under 100 concurrent processes.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'ChromaDB', 'asyncio', 'React', 'pytest', 'Concurrency Control'],
    githubUrl: 'https://github.com/bowsii',
    features: [
      {
        label: 'Atomic Task Claiming',
        detail: 'Database-enforced locks prevent multiple autonomous agents from overlapping tasks',
        icon: <ShieldCheck size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Semantic De-duplication',
        detail: 'ChromaDB vector similarity catches rephrased redundant plans before execution',
        icon: <Database size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Concurrency Verified',
        detail: '80 automated test cases with high-concurrency race condition tests (up to 100 workers)',
        icon: <CheckCircle2 size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Sprint Built',
        detail: 'Built and verified for the YC Fall 2026 x Moss Zero Latency Builder Sprint',
        icon: <Cpu size={16} className="text-[#C99B6D]" />,
      },
    ],
  },
  {
    num: '03',
    category: 'Mobile / Offline POS',
    name: 'KiranaFlow',
    desc: 'A billing app for local kirana shops that works without internet. Shopkeepers can bill and manage stock by voice, including Tamil and Tanglish commands, handled on the phone.',
    architectureNote: 'Local-first Android architecture utilizing on-device speech processing, SQLite transactional ledger, instant Bluetooth thermal receipt printing, and real-time inventory management.',
    tech: ['Kotlin', 'Android', 'On-Device AI', 'SQLite', 'Bluetooth Thermal POS', 'Tamil & Tanglish NLP'],
    githubUrl: 'https://github.com/bowsii',
    features: [
      {
        label: '100% Offline First',
        detail: 'Zero cloud reliance — all billing, inventory, and ledger storage execute on-device',
        icon: <ShieldCheck size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Tamil Voice Commands',
        detail: 'Natural spoken Tamil and Tanglish item additions processed entirely on the phone',
        icon: <Mic size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Local Ledger',
        detail: 'ACID-compliant SQLite database with automatic stock deduction and credit tracking',
        icon: <Database size={16} className="text-[#C99B6D]" />,
      },
      {
        label: 'Hardware Integration',
        detail: 'Low-latency Bluetooth thermal receipt printing for shop checkout counters',
        icon: <CheckCircle2 size={16} className="text-[#C99B6D]" />,
      },
    ],
  },
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: 0.25,
      ease: 'easeIn',
    },
  }),
};

const ProjectsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const total = PROJECTS.length;
  const project = PROJECTS[currentIndex];

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleSelect = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle if projects section is in view
      const el = document.getElementById('projects');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!isVisible) return;

      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section
      id="projects"
      className="px-4 sm:px-8 md:px-12 py-20 sm:py-28 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <div className="text-center mb-10 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block">
              // 03 Engineering Work
            </span>
            <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-mono min-h-[1.15em] flex items-center justify-center">
              <Typewriter words={['Projects']} typingSpeed={75} cursorColor="#C99B6D" />
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#A59B8F] max-w-lg mx-auto font-jakarta">
              Real systems with concurrency controls, RAG pipelines, and verified deployments.
            </p>
          </div>
        </FadeIn>

        {/* State-of-the-Art Open Sourced UI/UX Max Skills Slide Changer Bar */}
        <FadeIn delay={0.1} y={15}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 sm:p-2.5 rounded-2xl bg-[#141210]/90 backdrop-blur-md border border-[#2C2621] mb-6 shadow-lg">
            {/* Project Tabs Segmented Control */}
            <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {PROJECTS.map((p, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={p.num}
                    onClick={() => handleSelect(idx)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-mono tracking-wider transition-all duration-300 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-[#FFFFFF] shadow-[0_0_20px_rgba(201,155,109,0.25)]'
                        : 'text-[#A59B8F] hover:text-[#EADBCC] hover:bg-[#1E1A16]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeSlideIndicator"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#241D17] to-[#1C1713] border border-[#C99B6D]/60"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 text-[#C99B6D] font-bold">{p.num}</span>
                    <span className="relative z-10 font-semibold">{p.name}</span>
                    {isActive && (
                      <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[#C99B6D] animate-ping" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Slide Navigation Controls & Index Counter */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-4 px-2">
              <span className="text-xs font-mono text-[#A59B8F] tracking-widest">
                <span className="text-[#C99B6D] font-bold">{project.num}</span> / 0{total}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Project"
                  className="p-2 rounded-xl bg-[#1C1814] border border-[#2C2621] text-[#EADBCC] hover:text-[#FFFFFF] hover:border-[#C99B6D]/50 hover:bg-[#251F19] transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Project"
                  className="p-2 rounded-xl bg-[#1C1814] border border-[#2C2621] text-[#EADBCC] hover:text-[#FFFFFF] hover:border-[#C99B6D]/50 hover:bg-[#251F19] transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Dynamic Project Slide Card with 3D Depth & Directional Slide Motion */}
        <div className="relative mb-10 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={project.num}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <Card3D
                maxTilt={4}
                glareOpacity={0.16}
                className="rounded-3xl border border-[#C99B6D]/35 bg-[#141210]/90 backdrop-blur-xl p-6 sm:p-8 md:p-10 flex flex-col gap-6 shadow-[0_20px_55px_rgba(0,0,0,0.7)]"
              >
                {/* Top Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#26211C]">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-3xl sm:text-4xl md:text-5xl font-black text-[#C99B6D]">
                      {project.num}
                    </span>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest font-mono text-[#A59B8F] flex items-center gap-1.5">
                        <Sparkles size={11} className="text-[#C99B6D]" />
                        {project.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-[#F4EFEA] font-mono tracking-wide mt-0.5">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <LiveProjectButton
                      label={project.liveUrl ? 'Live Project' : 'View on GitHub'}
                      href={project.liveUrl || project.githubUrl || '#'}
                    />
                  </div>
                </div>

                {/* Narrative Description & Architecture Notes */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-7">
                    <h4 className="text-xs uppercase tracking-wider font-mono text-[#C99B6D] mb-1.5 font-semibold">
                      System Overview
                    </h4>
                    <p className="text-sm sm:text-base text-[#EADBCC] leading-relaxed font-jakarta">
                      {project.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 p-4 rounded-2xl bg-[#1A1714] border border-[#2C2621]">
                    <h4 className="text-xs uppercase tracking-wider font-mono text-[#A59B8F] mb-1.5 font-semibold">
                      Technical Architecture
                    </h4>
                    <p className="text-xs text-[#A59B8F] leading-relaxed font-mono">
                      {project.architectureNote}
                    </p>
                  </div>
                </div>

                {/* Structured Engineering Capabilities Grid */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono text-[#C99B6D] mb-3 font-semibold">
                    Core Engineering Specs
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {project.features.map((feat) => (
                      <div
                        key={feat.label}
                        className="p-3.5 rounded-2xl bg-[#181512] border border-[#26211C] flex flex-col justify-between hover:border-[#C99B6D]/40 transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="p-1.5 rounded-lg bg-[#221C16] border border-[#2C2621]">
                            {feat.icon}
                          </span>
                          <span className="text-xs font-semibold text-[#F4EFEA] font-mono">
                            {feat.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#A59B8F] leading-relaxed font-jakarta">
                          {feat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Chips & Pagination Dots */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-mono text-[#A59B8F] block mb-2">
                      Technologies &amp; Libraries
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#1C1814] text-[#C99B6D] border border-[#C99B6D]/20 hover:border-[#C99B6D]/50 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Keyboard Arrow Navigation Hint */}
                  <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-[#A59B8F]/70 self-end">
                    <span className="px-1.5 py-0.5 rounded bg-[#1C1814] border border-[#2C2621]">&larr;</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#1C1814] border border-[#2C2621]">&rarr;</span>
                    <span>to switch projects</span>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Open Source Contribution Banner */}
        <FadeIn delay={0.15} y={20}>
          <div className="rounded-3xl border border-[#C99B6D]/30 bg-[#161412] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex items-center gap-2">
                <GitPullRequest size={16} className="text-[#C99B6D]" />
                <span className="text-xs uppercase font-mono tracking-widest text-[#C99B6D]">
                  Open Source Merged Contribution
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#F4EFEA] font-mono">
                Apache Polaris
              </h3>
              <p className="text-xs sm:text-sm text-[#A59B8F] leading-relaxed max-w-xl font-jakarta">
                Improved metrics persistence initialization and lifecycle management, tightened dependency handling, and contributed automated unit and lifecycle tests.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['Java', 'Gradle', 'CI/CD', 'Automated Tests'].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#1F1A15] text-[#C5BDB2] border border-[#2C2621]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <LiveProjectButton
              label="View PR on GitHub"
              href="https://github.com/apache/polaris"
              icon={<ExternalLink size={14} />}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ProjectsSection;
