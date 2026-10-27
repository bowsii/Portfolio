import React from 'react';

interface LiveProjectButtonProps {
  label: string;
  href: string;
  icon?: React.ReactNode;
  className?: string;
}

const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label,
  href,
  icon,
  className = '',
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full border border-[#C99B6D]/30 bg-[#1A1714]/80 text-[#EADBCC] font-medium uppercase tracking-wider px-5 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm transition-all duration-300 hover:border-[#C99B6D] hover:text-white hover:bg-[#2A231C] hover:shadow-[0_0_16px_rgba(201,155,109,0.2)] whitespace-nowrap ${className}`}
    >
      {icon && <span className="text-[#C99B6D]">{icon}</span>}
      {label}
    </a>
  );
};

export default LiveProjectButton;
