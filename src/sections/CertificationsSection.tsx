import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import Card3D from '../components/Card3D';
import Typewriter from '../components/Typewriter';
import {
  Award,
  ExternalLink,
  Eye,
  Download,
  CheckCircle2,
  Calendar,
  X,
  FileCheck,
  Building2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: 'AI & Systems' | 'Professional';
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  pdf: string;
  description: string;
  skills: string[];
}

const CERTIFICATIONS: Certification[] = [
  {
    id: 'claude-mcp',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Claude Academy (Anthropic)',
    category: 'AI & Systems',
    date: 'September 14, 2026',
    verifyUrl: 'https://academy.claude.com/verify/9c8cc6afaaaba8cfbf06e93c4a28cbdc',
    image: '/certificates/claude-mcp.png',
    pdf: '/certificates/claude-mcp.pdf',
    description: 'Mastered Model Context Protocol (MCP) concepts: client-host-server architectures, dynamic tool registration, context injection, and safe LLM orchestration.',
    skills: ['Model Context Protocol', 'Tool Use', 'AI Architecture', 'Claude API'],
  },
  {
    id: 'claude-ai-capabilities',
    title: 'AI Capabilities and Limitations',
    issuer: 'Claude Academy (Anthropic)',
    category: 'AI & Systems',
    date: 'September 14, 2026',
    verifyUrl: 'https://academy.claude.com/verify/c2baedcbcbfebd17f8be04c8078db582',
    image: '/certificates/claude-ai-capabilities.png',
    pdf: '/certificates/claude-ai-capabilities.pdf',
    description: 'Deep dive into frontier model reasoning capabilities, prompt engineering boundaries, hallucination mitigation, and alignment evaluations.',
    skills: ['Prompt Engineering', 'AI Safety', 'Frontier LLMs', 'Reasoning Bounds'],
  },
  {
    id: 'ai-skills-passport',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    category: 'AI & Systems',
    date: '2025 – 2026',
    image: '/certificates/ai-skills-passport.png',
    pdf: '/certificates/ai-skills-passport.pdf',
    description: 'Comprehensive industry certification covering AI fundamentals, machine learning models, cloud capabilities, and enterprise employability modules.',
    skills: ['Generative AI', 'Microsoft Azure AI', 'Enterprise AI Ethics', 'Machine Learning'],
  },
  {
    id: 'satkaam-corporate',
    title: 'Campus to Corporate Program (Set A)',
    issuer: 'Satkaam Foundation',
    category: 'Professional',
    date: 'July – November 2025',
    image: '/certificates/satkaam-corporate.png',
    pdf: '/certificates/satkaam-corporate.pdf',
    description: 'Multi-month intensive corporate readiness, technical workflows, cross-functional collaboration, and software engineering discipline.',
    skills: ['Software Engineering Culture', 'Code Review Practices', 'Professional Delivery'],
  },
];

type CategoryFilter = 'All' | 'AI & Systems' | 'Professional';
const CATEGORIES: CategoryFilter[] = ['All', 'AI & Systems', 'Professional'];

const CertificationsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>('All');
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const filteredCerts = selectedFilter === 'All'
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter((c) => c.category === selectedFilter);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setIsZoomed(false);
    }
  }, [activeCert]);

  return (
    <section
      id="certifications"
      className="px-4 sm:px-8 md:px-12 py-20 sm:py-28 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      {/* Background ambient warm illumination */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] pointer-events-none opacity-15 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #C99B6D 0%, #4A3728 50%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <div className="text-center mb-10 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block">
              // 04 Credentials &amp; Verified Badges
            </span>
            <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-space min-h-[1.15em] flex items-center justify-center">
              <Typewriter words={['Certifications']} typingSpeed={75} cursorColor="#C99B6D" />
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#A59B8F] max-w-xl mx-auto font-jakarta leading-relaxed">
              Official industry certifications, Anthropic Claude Academy verified badges, and enterprise software engineering qualifications.
            </p>
          </div>
        </FadeIn>

        {/* Filter Pills */}
        <FadeIn delay={0.1} y={15}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => {
              const count = cat === 'All'
                ? CERTIFICATIONS.length
                : CERTIFICATIONS.filter((c) => c.category === cat).length;
              const isActive = selectedFilter === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer border ${
                    isActive
                      ? 'bg-[#C99B6D] text-[#0E0D0C] font-semibold border-[#C99B6D] shadow-[0_0_20px_rgba(201,155,109,0.35)] scale-105'
                      : 'bg-[#161412] text-[#A59B8F] border-[#2C2621] hover:border-[#C99B6D]/50 hover:text-[#EADBCC]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-[#0E0D0C]/20 text-[#0E0D0C]' : 'bg-[#221C17] text-[#C99B6D]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Coordinated 2x2 Grid of Certifications */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex"
              >
                <Card3D maxTilt={5} glareOpacity={0.16} className="w-full rounded-3xl flex">
                  <div className="w-full rounded-3xl bg-[#161412]/95 border border-[#2C2621] hover:border-[#C99B6D]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl">
                    {/* Top: Certificate Image Preview with Quick View Overlay */}
                    <div
                      className="relative aspect-[16/10] w-full bg-[#1A1714] overflow-hidden border-b border-[#2C2621] cursor-pointer"
                      onClick={() => setActiveCert(cert)}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover object-top filter brightness-[0.95] contrast-[1.02] group-hover:scale-105 group-hover:brightness-105 transition-all duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#161412] via-transparent to-transparent opacity-60" />

                      {/* Floating Category Badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0E0D0C]/85 backdrop-blur-md border border-[#C99B6D]/30 text-[10px] font-mono text-[#C99B6D]">
                        <Award size={12} />
                        <span>{cert.category}</span>
                      </div>

                      {/* Quick Inspect Hover Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0E0D0C]/50 backdrop-blur-[2px]">
                        <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C99B6D] text-[#0E0D0C] font-mono text-xs font-semibold shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Eye size={14} />
                          <span>View Credential</span>
                        </span>
                      </div>
                    </div>

                    {/* Middle: Certificate Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Issuer & Date */}
                        <div className="flex items-center justify-between text-xs text-[#A59B8F] font-mono mb-2.5">
                          <span className="flex items-center gap-1.5 text-[#C99B6D] font-medium truncate max-w-[70%]">
                            <Building2 size={13} className="flex-shrink-0" />
                            <span className="truncate">{cert.issuer}</span>
                          </span>
                          <span className="flex items-center gap-1 flex-shrink-0 text-[11px]">
                            <Calendar size={11} />
                            <span>{cert.date}</span>
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-[#F4EFEA] group-hover:text-[#C99B6D] transition-colors font-space leading-snug mb-2.5">
                          {cert.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs sm:text-[13px] text-[#B8ADA0] leading-relaxed font-jakarta line-clamp-3 mb-5">
                          {cert.description}
                        </p>
                      </div>

                      <div>
                        {/* Skills / Tech */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#221C17] text-[#EADBCC] border border-[#2C2621]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        {/* Bottom Action Row */}
                        <div className="flex items-center justify-between pt-4 border-t border-[#26211C] gap-2">
                          <button
                            onClick={() => setActiveCert(cert)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EADBCC] hover:text-[#C99B6D] transition-colors py-1 cursor-pointer"
                          >
                            <Eye size={13} />
                            <span>Preview</span>
                          </button>

                          <div className="flex items-center gap-2">
                            {cert.verifyUrl && (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-mono text-[#C99B6D] hover:underline"
                                title="Verify online at Claude Academy"
                              >
                                <CheckCircle2 size={13} />
                                <span>Verify</span>
                                <ExternalLink size={11} />
                              </a>
                            )}
                            <a
                              href={cert.pdf}
                              download
                              className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg bg-[#221C17] text-[#EADBCC] border border-[#2C2621] hover:border-[#C99B6D]/50 hover:text-white transition-colors"
                              title="Download PDF"
                            >
                              <Download size={12} />
                              <span>PDF</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Certificate Inspection Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] bg-[#161412] border border-[#C99B6D]/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#2C2621] bg-[#1A1714]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#221C17] border border-[#C99B6D]/30 text-[#C99B6D]">
                    <Award size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#F4EFEA] font-space line-clamp-1">
                      {activeCert.title}
                    </h3>
                    <p className="text-xs text-[#A59B8F] font-mono">
                      {activeCert.issuer} • {activeCert.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsZoomed((prev) => !prev)}
                    className="p-2 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#A59B8F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    title={isZoomed ? 'Zoom Out' : 'Zoom In'}
                  >
                    {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  </button>
                  <button
                    onClick={() => setActiveCert(null)}
                    className="p-2 rounded-xl bg-[#221C17] border border-[#2C2621] text-[#A59B8F] hover:text-[#FFFFFF] hover:bg-[#2F2720] transition-colors cursor-pointer"
                    title="Close (Esc)"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body - Image & Zoom viewport */}
              <div
                className={`relative flex-1 overflow-auto bg-[#0E0D0C] p-4 flex items-center justify-center transition-all ${
                  isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed((prev) => !prev)}
              >
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className={`rounded-xl shadow-2xl transition-all duration-300 max-h-[62vh] object-contain ${
                    isZoomed ? 'scale-150 my-10' : 'scale-100'
                  }`}
                />
              </div>

              {/* Modal Footer with Details & Actions */}
              <div className="p-5 sm:p-6 border-t border-[#2C2621] bg-[#161412] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-xs sm:text-[13px] text-[#EADBCC] font-jakarta leading-relaxed">
                    {activeCert.description}
                  </p>
                  {activeCert.credentialId && (
                    <p className="text-[11px] text-[#A59B8F] font-mono mt-1">
                      Credential ID: {activeCert.credentialId}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end flex-shrink-0">
                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C99B6D]/40 text-[#C99B6D] hover:bg-[#C99B6D]/10 font-mono text-xs transition-colors"
                    >
                      <CheckCircle2 size={14} />
                      <span>Verify Online</span>
                      <ExternalLink size={12} />
                    </a>
                  )}

                  <a
                    href={activeCert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#2C2621] text-[#EADBCC] hover:text-white hover:border-[#C99B6D]/40 font-mono text-xs transition-colors"
                  >
                    <FileCheck size={14} />
                    <span>Open PDF</span>
                  </a>

                  <a
                    href={activeCert.pdf}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C99B6D] text-[#0E0D0C] font-mono text-xs font-semibold hover:bg-[#E5B584] transition-colors shadow-md"
                  >
                    <Download size={14} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificationsSection;
