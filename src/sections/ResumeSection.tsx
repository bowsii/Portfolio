import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import Card3D from '../components/Card3D';
import Typewriter from '../components/Typewriter';
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  Calendar,
  Layers,
  CheckCircle2,
} from 'lucide-react';

const RESUME_PDF_PATH = '/resume/Bowsickdharan_P_Resume.pdf';
const RESUME_PREVIEW_IMG = '/resume/preview.png';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Open Source Contributor',
    company: 'Apache Polaris (Incubating)',
    location: 'Remote',
    period: '2025 – Present',
    highlights: [
      'Contributed merged enhancement in Java optimizing metrics persistence initialization and lifecycle management.',
      'Refined dependency handling to improve service efficiency, reliability, and maintainability across deployment environments.',
      'Added automated unit and integration tests to ensure deterministic behavior across diverse CI matrixes.',
      'Collaborated with maintainers and committers through code reviews, issue discussions, and CI/CD workflows.',
    ],
  },
  {
    role: 'Freelance Software Developer',
    company: 'Independent / Studio Hexraei',
    location: 'Remote',
    period: '2024 – Present',
    highlights: [
      'Engineered and deployed full-stack web applications and scalable RESTful backend services using modern Python and React.',
      'Implemented transactional database schemas, concurrency locks, and automated background workflow queues.',
      'Integrated third-party payment gateways, authentication providers, and cloud deployments on Linux and Docker.',
      'Delivered end-to-end software solutions from initial client requirements gathering through production deployment.',
    ],
  },
];

interface SkillGroup {
  category: string;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C'],
  },
  {
    category: 'Backend & APIs',
    skills: ['FastAPI', 'REST APIs', 'Pydantic', 'asyncio', 'asyncpg', 'Distributed Systems'],
  },
  {
    category: 'Frontend & Data',
    skills: ['React', 'Next.js', 'PostgreSQL', 'SQLite', 'ChromaDB', 'MySQL', 'Tailwind CSS'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['RAG Pipelines', 'Hybrid Search (BM25 + RRF)', 'Cross-Encoder Reranking', 'OCR', 'Vector Databases', 'STT / TTS'],
  },
  {
    category: 'DevOps & Tooling',
    skills: ['Git & GitHub', 'Linux / Bash', 'pytest', 'Docker', 'CI/CD Pipelines', 'Render / Vercel'],
  },
];

const ResumeSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'coordinated' | 'document'>('coordinated');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalZoom, setModalZoom] = useState(false);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setModalZoom(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setModalZoom(false);
    }
  }, [isModalOpen]);

  return (
    <section
      id="resume"
      className="px-4 sm:px-8 md:px-12 py-20 sm:py-28 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      {/* Background ambient warm illumination */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[550px] pointer-events-none opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #C99B6D 0%, #4A3728 50%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <div className="text-center mb-10 sm:mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block">
              // 05 Curriculum Vitae
            </span>
            <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-kanit min-h-[1.15em] flex items-center justify-center">
              <Typewriter words={['Resume']} typingSpeed={75} cursorColor="#C99B6D" />
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#A59B8F] max-w-xl mx-auto font-jakarta leading-relaxed">
              Engineering experience, open source contributions, distributed architecture, and formal academic qualifications.
            </p>
          </div>
        </FadeIn>

        {/* Action Bar & Mode Switcher */}
        <FadeIn delay={0.1} y={15}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-[#141210]/90 backdrop-blur-md border border-[#2C2621] mb-8 shadow-xl">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#1B1713] border border-[#2C2621] w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('coordinated')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'coordinated'
                    ? 'bg-[#C99B6D] text-[#0E0D0C] font-semibold shadow-md'
                    : 'text-[#A59B8F] hover:text-[#EADBCC]'
                }`}
              >
                <Layers size={13} />
                <span>Overview &amp; Document</span>
              </button>
              <button
                onClick={() => setActiveTab('document')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'document'
                    ? 'bg-[#C99B6D] text-[#0E0D0C] font-semibold shadow-md'
                    : 'text-[#A59B8F] hover:text-[#EADBCC]'
                }`}
              >
                <FileText size={13} />
                <span>Document Sheet View</span>
              </button>
            </div>

            {/* Quick Actions (Open PDF, Download) */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#2C2621] bg-[#1A1714] text-[#EADBCC] text-xs font-mono hover:border-[#C99B6D]/50 hover:text-white transition-all shadow-sm"
              >
                <ExternalLink size={13} />
                <span>Open in Tab</span>
              </a>

              <a
                href={RESUME_PDF_PATH}
                download="Bowsickdharan_P_Resume.pdf"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-[#C99B6D] to-[#B38356] text-[#0E0D0C] text-xs font-mono font-bold hover:brightness-110 transition-all shadow-[0_0_20px_rgba(201,155,109,0.3)]"
              >
                <Download size={14} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Mode 1: Coordinated Split Layout (Left: Structured Profile, Right: Coordinated Resume Document) */}
        {activeTab === 'coordinated' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Experience, Education, and Skills (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              {/* Experience Card */}
              <FadeIn delay={0.15} y={20}>
                <div className="p-6 sm:p-7 rounded-3xl bg-[#161412] border border-[#2C2621] shadow-xl">
                  <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-[#2C2621]">
                    <span className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                      <Briefcase size={18} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#F4EFEA] font-space">
                        Experience &amp; Contributions
                      </h3>
                      <p className="text-xs text-[#A59B8F] font-mono">
                        Open source stewardship &amp; freelance software engineering
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.role} className="relative pl-5 border-l-2 border-[#C99B6D]/30">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#C99B6D] shadow-[0_0_8px_rgba(201,155,109,0.8)]" />
                        
                        <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
                          <h4 className="text-sm sm:text-base font-bold text-[#EADBCC] font-space">
                            {exp.role}
                          </h4>
                          <span className="text-xs font-mono text-[#C99B6D] flex items-center gap-1">
                            <Calendar size={11} />
                            {exp.period}
                          </span>
                        </div>

                        <div className="text-xs font-mono text-[#A59B8F] mb-2.5">
                          <span className="text-[#F4EFEA]">{exp.company}</span> • {exp.location}
                        </div>

                        <ul className="space-y-1.5">
                          {exp.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-xs sm:text-[13px] text-[#C5BDB2] leading-relaxed font-jakarta flex items-start gap-2"
                            >
                              <span className="text-[#C99B6D] mt-1.5 text-[8px]">◆</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Formal Education Card */}
              <FadeIn delay={0.2} y={20}>
                <div className="p-6 sm:p-7 rounded-3xl bg-[#161412] border border-[#2C2621] shadow-xl">
                  <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#2C2621]">
                    <span className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                      <GraduationCap size={18} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#F4EFEA] font-space">
                        Formal Education
                      </h3>
                      <p className="text-xs text-[#A59B8F] font-mono">
                        Academic credentials and foundational coursework
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1B1713] border border-[#2C2621]/80">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-[#F4EFEA] font-space">
                          B.Tech in Artificial Intelligence &amp; Machine Learning
                        </h4>
                        <p className="text-xs text-[#C99B6D] font-mono mt-0.5">
                          Sri Shakthi Institute of Engineering and Technology
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#2A2219] border border-[#C99B6D]/30 text-xs font-mono text-[#EADBCC]">
                        2024 – 2028
                      </span>
                    </div>

                    <div className="flex items-center gap-3 my-2.5">
                      <div className="px-3 py-1 rounded-lg bg-[#221C16] border border-[#3A2F24] text-xs font-mono">
                        <span className="text-[#A59B8F]">CGPA: </span>
                        <span className="text-[#C99B6D] font-bold">8.16 / 10.0</span>
                      </div>
                      <span className="text-xs text-[#A59B8F] font-jakarta">Coimbatore, India</span>
                    </div>

                    <div className="text-xs text-[#A59B8F] font-mono pt-2 border-t border-[#26211C]">
                      <span className="text-[#EADBCC] font-medium">Relevant Coursework: </span>
                      Algorithms, Object Oriented Programming, DBMS, Operating Systems, Computer Networks
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Technical Competencies Matrix */}
              <FadeIn delay={0.25} y={20}>
                <div className="p-6 rounded-3xl bg-[#161412] border border-[#2C2621] shadow-xl">
                  <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#2C2621]">
                    <span className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                      <Code2 size={18} />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#F4EFEA] font-space">
                        Technical Competencies
                      </h3>
                      <p className="text-xs text-[#A59B8F] font-mono">
                        Languages, frameworks, databases, and AI tooling
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.category} className="p-3 rounded-2xl bg-[#1B1713] border border-[#2A241E]/80">
                        <span className="text-[11px] uppercase tracking-wider font-mono text-[#C99B6D] block mb-2 font-semibold">
                          {group.category}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#221C17] text-[#EADBCC] border border-[#2E2822] hover:border-[#C99B6D]/40 transition-colors"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Full-Height Coordinated Resume Document Card (5 cols) */}
            <div className="lg:col-span-5 flex flex-col h-full">
              <FadeIn delay={0.18} y={20} className="h-full flex flex-col">
                <Card3D maxTilt={4} glareOpacity={0.15} className="h-full rounded-3xl flex flex-col">
                  <div className="h-full rounded-3xl bg-[#161412] border border-[#2C2621] hover:border-[#C99B6D]/40 transition-all duration-300 shadow-2xl flex flex-col justify-between p-5 sm:p-6 group">
                    {/* Top Bar of Document Card */}
                    <div className="flex items-center justify-between pb-4 border-b border-[#2C2621] mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                          <FileText size={16} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#F4EFEA] font-space">
                            Curriculum Vitae Sheet
                          </h4>
                          <span className="text-[11px] text-[#A59B8F] font-mono">
                            Bowsickdharan_P_Resume.pdf
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#221C17] border border-[#C99B6D]/30 text-[10px] font-mono text-[#C99B6D]">
                        <CheckCircle2 size={11} />
                        <span>ATS Standard</span>
                      </div>
                    </div>

                    {/* Middle: Rendered Document Paper Frame */}
                    <div
                      className="relative flex-1 min-h-[460px] sm:min-h-[560px] rounded-2xl overflow-hidden bg-[#1E1A17] border border-[#2C2621] p-2 flex items-center justify-center cursor-pointer shadow-inner"
                      onClick={() => setIsModalOpen(true)}
                    >
                      <div className="relative w-full h-full rounded-xl overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.8)] border border-[#C99B6D]/20 group-hover:border-[#C99B6D]/50 transition-all duration-300 bg-white">
                        <img
                          src={RESUME_PREVIEW_IMG}
                          alt="Bowsickdharan P Resume Document"
                          className="w-full h-full object-cover object-top filter brightness-[0.97] group-hover:scale-[1.02] transition-transform duration-500"
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4 text-center">
                          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#C99B6D] text-[#0E0D0C] font-mono text-xs font-bold shadow-xl transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <Maximize2 size={14} />
                            <span>Click to Inspect Full Size</span>
                          </span>
                          <span className="text-[11px] text-[#EADBCC] font-mono">
                            High resolution document viewer with zoom
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Bar of Document Card */}
                    <div className="mt-4 pt-4 border-t border-[#2C2621] flex items-center justify-between gap-3">
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C99B6D] hover:underline cursor-pointer py-1"
                      >
                        <Eye size={13} />
                        <span>Fullscreen Preview</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={RESUME_PDF_PATH}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#2C2621] bg-[#1A1714] text-[#EADBCC] text-xs font-mono hover:border-[#C99B6D]/50 hover:text-white transition-all"
                          title="Open PDF in new tab"
                        >
                          <ExternalLink size={12} />
                          <span>Open</span>
                        </a>

                        <a
                          href={RESUME_PDF_PATH}
                          download="Bowsickdharan_P_Resume.pdf"
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C99B6D] text-[#0E0D0C] text-xs font-mono font-bold hover:bg-[#E5B584] transition-colors shadow-md"
                        >
                          <Download size={13} />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </FadeIn>
            </div>
          </div>
        )}

        {/* Mode 2: Dedicated Large-Format Document Sheet View */}
        {activeTab === 'document' && (
          <FadeIn delay={0.1} y={15}>
            <div className="flex flex-col items-center">
              <div className="w-full max-w-4xl rounded-3xl bg-[#161412] border border-[#2C2621] p-5 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#2C2621]">
                  <div>
                    <h3 className="text-lg font-bold text-[#F4EFEA] font-space">
                      Bowsickdharan_P_Resume.pdf
                    </h3>
                    <p className="text-xs text-[#A59B8F] font-mono">
                      Curriculum Vitae • AI &amp; Backend Engineering • ATS Standard
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#EADBCC] text-xs font-mono hover:border-[#C99B6D]/50 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={13} />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </button>
                    <a
                      href={RESUME_PDF_PATH}
                      download="Bowsickdharan_P_Resume.pdf"
                      className="px-4 py-1.5 rounded-xl bg-[#C99B6D] text-[#0E0D0C] text-xs font-mono font-bold hover:bg-[#E5B584] flex items-center gap-1.5 transition-colors"
                    >
                      <Download size={13} />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Rendered Document Sheet Container */}
                <div
                  className="relative rounded-2xl overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] border border-[#C99B6D]/30 cursor-pointer group"
                  onClick={() => setIsModalOpen(true)}
                >
                  <img
                    src={RESUME_PREVIEW_IMG}
                    alt="Resume Full Document Sheet"
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C99B6D] text-[#0E0D0C] font-mono text-sm font-bold shadow-xl">
                      <Maximize2 size={16} />
                      <span>Click to View Full Size</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        )}
      </div>

      {/* Fullscreen Document Inspection Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => {
              setIsModalOpen(false);
              setModalZoom(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[94vh] bg-[#161412] border border-[#C99B6D]/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-[#2C2621] bg-[#1A1714]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                    <FileText size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#F4EFEA] font-space">
                      Bowsickdharan P — Engineering Resume
                    </h3>
                    <p className="text-xs text-[#A59B8F] font-mono">
                      PDF Document • Coimbatore, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setModalZoom((prev) => !prev)}
                    className="p-2 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#A59B8F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    title={modalZoom ? 'Zoom Out' : 'Zoom In'}
                  >
                    {modalZoom ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  </button>
                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#A59B8F] hover:text-[#FFFFFF] transition-colors"
                    title="Open in new browser tab"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href={RESUME_PDF_PATH}
                    download="Bowsickdharan_P_Resume.pdf"
                    className="p-2 rounded-xl bg-[#C99B6D] text-[#0E0D0C] hover:bg-[#E5B584] transition-colors"
                    title="Download PDF"
                  >
                    <Download size={16} />
                  </a>
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      setModalZoom(false);
                    }}
                    className="p-2 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#A59B8F] hover:text-[#FFFFFF] hover:bg-[#2F2720] transition-colors cursor-pointer ml-1"
                    title="Close (Esc)"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body with Zoom Support */}
              <div
                className={`relative flex-1 overflow-auto bg-[#0E0D0C] p-4 sm:p-6 flex items-center justify-center ${
                  modalZoom ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setModalZoom((prev) => !prev)}
              >
                <img
                  src={RESUME_PREVIEW_IMG}
                  alt="Resume Full Preview"
                  className={`rounded-xl shadow-2xl transition-all duration-300 max-h-[72vh] object-contain ${
                    modalZoom ? 'scale-150 my-16' : 'scale-100'
                  }`}
                />
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3 border-t border-[#2C2621] bg-[#161412] flex items-center justify-between text-xs text-[#A59B8F] font-mono">
                <span>Updated for 2026 roles • AI &amp; Systems Engineering</span>
                <a
                  href={RESUME_PDF_PATH}
                  download="Bowsickdharan_P_Resume.pdf"
                  className="text-[#C99B6D] hover:underline flex items-center gap-1"
                >
                  <Download size={13} />
                  <span>Download Bowsickdharan_P_Resume.pdf</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ResumeSection;
