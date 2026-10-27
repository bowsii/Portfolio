import React from 'react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import Card3D from '../components/Card3D';
import Typewriter from '../components/Typewriter';
import { BookOpen, GitMerge, Code, MapPin, GraduationCap, Sparkles, Terminal, Layers, Compass } from 'lucide-react';

const ABOUT_PARAGRAPHS = [
  {
    topic: 'Core Disciplines',
    icon: <Sparkles size={16} className="text-[#C99B6D]" />,
    text: 'I am a third-year Artificial Intelligence and Machine Learning (AIML) student passionate about building intelligent, scalable, and impactful software solutions. My technical interests span AI engineering, machine learning, full-stack development, system design, and distributed systems.',
  },
  {
    topic: 'Technical Foundation & Architecture',
    icon: <Terminal size={16} className="text-[#C99B6D]" />,
    text: 'I have a strong foundation in Python, C, and Java, along with experience in modern web technologies, backend development, databases, and AI frameworks. Beyond implementation, I focus on understanding how software systems are designed, how their components interact, and how to build reliable, maintainable, and scalable architectures.',
  },
  {
    topic: 'Continuous Learning & Problem Solving',
    icon: <Layers size={16} className="text-[#C99B6D]" />,
    text: 'I enjoy solving complex problems, exploring emerging technologies, and continuously strengthening my skills in data structures and algorithms, large language models, MLOps, cloud computing, and system architecture. I believe in learning by building, approaching challenges analytically, and translating ideas into practical solutions.',
  },
  {
    topic: 'Open Source & Impact',
    icon: <Compass size={16} className="text-[#C99B6D]" />,
    text: 'Through hackathons, collaborative development, and open-source exploration, I aim to grow as an engineer who combines strong software engineering principles with the potential of AI to solve real-world problems. My goal is to design and develop intelligent systems that are not only innovative but also efficient, reliable, and built to scale.',
  },
];

const STATS = [
  { value: '230', label: 'LeetCode Solved', icon: <Code size={16} /> },
  { value: '8.16', label: 'CGPA (AIML)', icon: <GraduationCap size={16} /> },
  { value: '2', label: 'Papers Published', icon: <BookOpen size={16} /> },
  { value: '1', label: 'Merged Polaris PR', icon: <GitMerge size={16} /> },
];

const SKILLS = [
  'Python', 'C', 'Java', 'SQL', 'FastAPI', 'asyncio', 'PostgreSQL',
  'ChromaDB', 'React', 'Next.js', 'Docker', 'pytest', 'CI/CD',
  'RAG', 'Hybrid Search', 'BM25', 'OCR', 'Kotlin', 'Linux',
];

const AboutSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-12 py-20 sm:py-28"
      style={{ background: 'transparent' }}
    >
      {/* Background warm ambient illumination */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] pointer-events-none opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #C99B6D 0%, #4A3728 50%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <div className="text-center mb-10 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-2 block">
              // 01 Background &amp; Engineering Focus
            </span>
            <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-kanit min-h-[1.15em] flex items-center justify-center">
              <Typewriter words={['About me']} typingSpeed={75} cursorColor="#C99B6D" />
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-[#A59B8F] font-mono">
              <span className="text-[#EADBCC] font-semibold">Bowsickdharan P</span>
              <span>•</span>
              <span className="text-[#C99B6D]">AI &amp; Backend System Engineer</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin size={12} className="text-[#C99B6D]" />
                Coimbatore, India
              </span>
            </div>
            <p className="text-[11px] text-[#A59B8F]/80 mt-1 font-mono">
              Sri Shakthi Institute of Engineering and Technology
            </p>
          </div>
        </FadeIn>

        {/* 4 Stats Cards in a clean horizontal grid with 3D tilt */}
        <FadeIn delay={0.15} y={20}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full mb-10">
            {STATS.map((stat) => (
              <Card3D
                key={stat.label}
                maxTilt={6}
                glareOpacity={0.15}
                className="h-full rounded-2xl"
              >
                <div className="h-full p-4 sm:p-5 rounded-2xl bg-[#161412] border border-[#26211C] hover:border-[#C99B6D]/40 transition-colors flex flex-col justify-between shadow-md">
                  <div className="text-[#C99B6D] mb-2">{stat.icon}</div>
                  <div>
                    <div className="hero-heading font-black text-2xl sm:text-3xl font-kanit">
                      {stat.value}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A59B8F] mt-1 font-space">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </FadeIn>

        {/* Narrative Blocks Grid (2x2 on large screens, stacked on mobile) with 3D depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-10">
          {ABOUT_PARAGRAPHS.map((para, i) => (
            <FadeIn key={para.topic} delay={0.2 + i * 0.08} y={20}>
              <Card3D
                maxTilt={4.5}
                glareOpacity={0.12}
                className="h-full rounded-2xl"
              >
                <div className="h-full p-5 sm:p-6 rounded-2xl bg-[#161412]/85 border border-[#26211C] hover:border-[#C99B6D]/35 transition-all shadow-md flex flex-col">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="p-1 rounded bg-[#221C16] border border-[#2C2621]">
                      {para.icon}
                    </span>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-[#C99B6D] font-semibold">
                      {para.topic}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13.5px] md:text-sm text-[#EADBCC] leading-relaxed font-jakarta flex-1">
                    {para.text}
                  </p>
                </div>
              </Card3D>
            </FadeIn>
          ))}
        </div>

        {/* Core Technologies & Contact Row */}
        <FadeIn delay={0.45} y={15}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-7 rounded-3xl bg-[#161412] border border-[#26211C] w-full">
            <div className="flex flex-col gap-2 max-w-xl text-center sm:text-left">
              <span className="text-xs uppercase tracking-widest text-[#A59B8F] font-mono">
                Core Technologies &amp; Languages
              </span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#C99B6D]/20 bg-[#1A1714] text-[#EADBCC] text-xs font-mono px-3 py-0.5 hover:border-[#C99B6D]/60 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-shrink-0">
              <ContactButton label="Let's Connect" onClick={scrollToContact} />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
