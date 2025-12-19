import React, { useEffect, useState } from 'react';
import { Feather } from 'lucide-react';

const QuillScroll: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      
      if (scrollHeight > 0) {
        setScrollPercentage((scrolled / scrollHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-2 md:right-4 top-24 bottom-24 w-1 pointer-events-none z-40 hidden md:block">
      {/* Track */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-magical-gold/20 -translate-x-1/2"></div>
      
      {/* Quill Indicator */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 transition-all duration-100 ease-out"
        style={{ top: `${scrollPercentage}%` }}
      >
        <div className="relative">
            {/* The Quill */}
            <Feather 
                className="w-6 h-6 text-magical-gold -rotate-45 fill-magical-gold/10 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" 
                strokeWidth={1.5}
            />
            {/* Ink Drop Trail Effect if near bottom? Maybe too complex. Just a glow. */}
            <div className="absolute top-full left-0 w-1 h-1 bg-magical-gold rounded-full opacity-50 blur-[1px]"></div>
        </div>
      </div>
    </div>
  );
};

export default QuillScroll;