import React, { useRef, useState, useCallback } from 'react';

interface LivingPortraitProps {
  src: string;
  alt: string;
  className?: string;
  frameStyle?: 'rect' | 'cameo' | 'arch';
}

const LivingPortrait: React.FC<LivingPortraitProps> = ({ src, alt, className = '', frameStyle = 'rect' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState('translate(0px, 0px) scale(1.05)');
  const requestRef = useRef<number | undefined>(undefined);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (requestRef.current) return;

    requestRef.current = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        
        // Division controls sensitivity - higher number = less movement
        const x = (clientX - left - width / 2) / 25; 
        const y = (clientY - top - height / 2) / 25;
        
        setTransformStyle(`translate(${x}px, ${y}px) scale(1.05)`);
        requestRef.current = undefined;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = undefined;
    }
    setTransformStyle('translate(0px, 0px) scale(1.05)');
  }, []);

  const getClipPath = () => {
      switch(frameStyle) {
          case 'cameo': return 'url(#frame-cameo)';
          case 'arch': return 'url(#frame-arch)';
          default: return 'none';
      }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden group ${className}`}
      style={{ clipPath: getClipPath() }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className="w-full h-full transition-transform duration-500 ease-out will-change-transform"
        style={{ transform: transformStyle }} 
      >
        {/* Breathing Animation Wrapper */}
        <div className="w-full h-full animate-[float_6s_ease-in-out_infinite]"> 
           <img 
             src={src} 
             alt={alt} 
             className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.1] group-hover:brightness-100 transition-all duration-700" 
           />
        </div>
      </div>
      
      {/* Vignette Overlay (Adjusted for frames) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)] pointer-events-none"></div>
      
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay"></div>
      
      {/* Internal Frame Border (Simulated via overlay div) */}
      <div className="absolute inset-0 border-[6px] border-magical-gold/20 pointer-events-none opacity-80" style={{ clipPath: getClipPath() }}></div>
    </div>
  );
};

export default LivingPortrait;