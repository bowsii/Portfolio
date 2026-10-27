import React from 'react';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'Contact Me',
  onClick,
  href,
  className = '',
}) => {
  const baseClasses =
    'relative inline-flex items-center justify-center font-medium uppercase tracking-wider ' +
    'rounded-full px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm ' +
    'transition-all duration-300 select-none group overflow-hidden cursor-pointer ' +
    'text-[#F4EFEA] border border-[#C99B6D]/40 hover:border-[#C99B6D] ' +
    'hover:shadow-[0_0_24px_rgba(201,155,109,0.3)] hover:-translate-y-0.5 ' +
    className;

  const style: React.CSSProperties = {
    background: 'linear-gradient(135deg, #1C1815 0%, #3A2B1F 55%, #7D5734 100%)',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(244, 239, 234, 0.2)',
  };

  const content = (
    <>
      {/* Subtle warm shimmer highlight */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C99B6D]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
      <span className="relative z-10 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C99B6D] group-hover:scale-125 transition-transform duration-200" />
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} style={style} className={baseClasses} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button style={style} className={baseClasses} onClick={onClick}>
      {content}
    </button>
  );
};

export default ContactButton;
