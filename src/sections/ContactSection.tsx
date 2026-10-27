import React from 'react';
import { Mail, Github, Linkedin, Code2 } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import Typewriter from '../components/Typewriter';

const LINKS = [
  {
    label: 'Email',
    href: 'mailto:bowsickdharan@gmail.com',
    icon: <Mail size={16} />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/bowsii',
    icon: <Github size={16} />,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/bowsickdharan',
    icon: <Linkedin size={16} />,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/dharan2106',
    icon: <Code2 size={16} />,
  },
];

const ContactSection: React.FC = () => {
  return (
    <footer
      id="contact"
      className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 relative border-t border-[#26211C]/60"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Section Header */}
        <FadeIn delay={0} y={25}>
          <span className="font-mono text-xs uppercase tracking-widest text-[#C99B6D] mb-3 block">
            // 07 Get In Touch
          </span>
          <h2 className="hero-heading font-black uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-kanit mb-4 min-h-[1.15em] flex items-center justify-center">
            <Typewriter words={["Let's talk"]} typingSpeed={75} cursorColor="#C99B6D" />
          </h2>
          <p className="text-xs sm:text-sm text-[#A59B8F] max-w-md mx-auto mb-10 font-jakarta leading-relaxed">
            Have a project, system architecture discussion, or client collaboration in mind? Reach out anytime.
          </p>
        </FadeIn>

        {/* Links Row */}
        <FadeIn delay={0.15} y={20}>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-14">
            {LINKS.map((link) => (
              <LiveProjectButton
                key={link.label}
                label={link.label}
                href={link.href}
                icon={link.icon}
              />
            ))}
          </div>
        </FadeIn>

        {/* Direct Email Display */}
        <FadeIn delay={0.2} y={15}>
          <div className="inline-block p-4 rounded-2xl bg-[#141210] border border-[#26211C] mb-12">
            <span className="text-xs font-mono text-[#A59B8F] block mb-1">Direct Inquiries</span>
            <a
              href="mailto:bowsickdharan@gmail.com"
              className="text-sm sm:text-base font-mono text-[#C99B6D] hover:underline"
            >
              bowsickdharan@gmail.com
            </a>
          </div>
        </FadeIn>

        {/* Bottom Attribution Line */}
        <FadeIn delay={0.3} y={10}>
          <div className="pt-8 border-t border-[#26211C]/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A59B8F] font-jakarta">
            <p>Bowsickdharan P • Coimbatore, India</p>
            <p className="font-mono text-[11px] text-[#A59B8F]/80">Co-founder, Studio Hexraei</p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default ContactSection;
