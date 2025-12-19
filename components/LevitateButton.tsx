import React, { useEffect, useState } from 'react';
import { ChevronUp, Feather } from 'lucide-react';

const LevitateButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 left-8 z-40 group
        transition-all duration-700 transform
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}
      `}
      aria-label="Levitate to Top"
    >
      <div className="relative flex flex-col items-center">
        {/* Magic Glow */}
        <div className="absolute inset-0 bg-magical-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Feather Icon */}
        <div className="relative transform group-hover:-translate-y-2 transition-transform duration-500">
           <Feather className="w-8 h-8 text-magical-gold opacity-80 group-hover:opacity-100 group-hover:rotate-12 transition-all" />
        </div>
        
        <span className="font-serif text-[0.6rem] uppercase tracking-widest text-magical-gold/50 group-hover:text-magical-gold mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Levitate
        </span>
      </div>
    </button>
  );
};

export default LevitateButton;