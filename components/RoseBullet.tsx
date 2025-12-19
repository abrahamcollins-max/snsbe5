import React from 'react';

interface RoseBulletProps {
  className?: string;
}

const RoseBullet: React.FC<RoseBulletProps> = ({ className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center w-6 h-6 mr-3 flex-shrink-0 group ${className}`}>
      {/* 7 Petals SVG */}
      <svg viewBox="0 0 100 100" className="w-full h-full text-magical-rose fill-current drop-shadow-md transform transition-transform group-hover:rotate-180 duration-[2000ms]">
         {/* Center */}
         <circle cx="50" cy="50" r="12" className="text-magical-gold fill-current" />
         
         {/* Petals - 360 / 7 approx 51.4 degrees */}
         {[...Array(7)].map((_, i) => (
             <g key={i} transform={`rotate(${i * 51.43} 50 50)`}>
                <path d="M50 50 Q 30 20 50 5 Q 70 20 50 50" className="opacity-90" />
                <path d="M50 50 Q 30 20 50 5" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
             </g>
         ))}
      </svg>
      
      {/* Morning Dew Effect */}
      {/* Primary Glint */}
      <div className="absolute top-1 right-[25%] w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_white] opacity-90 animate-pulse"></div>
      
      {/* Secondary Sparkle */}
      <div className="absolute top-1 right-[25%] w-1.5 h-1.5 bg-white rounded-full opacity-0 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
      
      {/* Subtle sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>
    </div>
  );
};

export default RoseBullet;