import React, { useEffect, useRef, useState } from 'react';

interface DropCapProps {
  letter: string;
}

const DropCap: React.FC<DropCapProps> = ({ letter }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="float-left mr-3 mt-[-6px] relative w-16 h-16 flex items-center justify-center">
       <div className={`font-gothic text-6xl text-transparent bg-clip-text bg-gradient-to-br from-magical-gold to-wood-light relative z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
         {letter}
       </div>
       
       {/* Animated Border/Decoration */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="#ffd700" 
            strokeWidth="1" 
            className={`transition-all duration-[2000ms] ease-out ${isVisible ? 'opacity-30' : 'opacity-0'}`}
            strokeDasharray="283"
            strokeDashoffset={isVisible ? '0' : '283'}
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          />
       </svg>
    </div>
  );
};

export default DropCap;