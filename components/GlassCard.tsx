import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = false, onClick }) => {
  // Ultra-modern Glassmorphism: lower opacity background, stronger blur, very subtle gradient border
  const baseClasses = "relative glass-shine overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-500 ease-out";
  const hoverClasses = hoverEffect ? "hover:scale-[1.01] hover:bg-white/[0.12] hover:shadow-[0_15px_50px_0_rgba(0,0,0,0.5)] hover:border-white/20 cursor-pointer" : "";

  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
    >
      {/* Glossy reflection gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};